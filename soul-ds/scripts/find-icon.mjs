#!/usr/bin/env node
/**
 * Soul DS — find-icon.mjs
 *
 * Resolve uma intenção em linguagem natural para um ícone da DS.
 * Pensado para ser chamado por um agente antes de gerar qualquer markup com ícone.
 *
 * Uso:
 *   node scripts/find-icon.mjs "salvar"
 *   node scripts/find-icon.mjs "leito ocupado" --colecao mv-hosp
 *   node scripts/find-icon.mjs "filtro" --json
 *   node scripts/find-icon.mjs "excluir" --html
 */

import { readFileSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');
const { icones, indice } = JSON.parse(readFileSync(join(ROOT, 'data/icons.json'), 'utf8'));

const argv = process.argv.slice(2);
const flags = new Set(argv.filter((a) => a.startsWith('--')));
const colIdx = argv.indexOf('--colecao');
const colecaoFiltro = colIdx > -1 ? argv[colIdx + 1] : null;
const consulta = argv.filter((a, i) => !a.startsWith('--') && argv[i - 1] !== '--colecao').join(' ');

if (!consulta) {
  console.error('uso: node scripts/find-icon.mjs "<intenção>" [--colecao mv-hosp|mv-basico] [--json] [--html]');
  process.exit(1);
}

const norm = (s) => s.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase();
const STOP = new Set(['de', 'do', 'da', 'dos', 'das', 'e', 'em', 'a', 'o', 'para', 'com', 'no', 'na', 'um', 'uma']);
const termos = norm(consulta).split(/\s+/).filter((t) => t && !STOP.has(t));

/* ── Pontuação BM25 com cobertura de termos ───────────────────────────── */
/* Substitui soma ponderada por IDF puro:
   - Okapi BM25 (k1=1.2, b=0.75) com normalização de tamanho de documento
     evita que diferenças marginais de frequência em corpus pequeno (df 5 vs 6)
     invertam o resultado ou premiem ícones com muitos sinônimos genéricos.
   - Cobertura de termos (quantos termos distintos da consulta casaram) evita
     que 1 termo raro vença um ícone que casa todos os termos da intenção.
   - Penalidade por segmentos extras não solicitados no nome do ícone preserva
     conceitos-base (`fechar`, `prescricao`, `notificacao`) sobre compostos
     (`janela_maximizar`, `med_gatilho`, `notificacao_email`). */

const K1 = 1.2;
const B = 0.3;

const entradas = Object.entries(icones);
const N = entradas.length;

// Pré-computa tamanho de documento (tokens únicos normalizados), segmentos do nome e categoria
const docInfo = new Map();
let somaDl = 0;
for (const [id, ico] of entradas) {
  const nomePartes = norm(ico.nome).split(/[_-]+/).filter(Boolean);
  const catPartes = norm(ico.categoria || '').split(/[^a-z0-9]+/).filter(Boolean);
  const kwTokens = new Set();
  for (const kw of ico.keywords || []) {
    for (const tok of norm(kw).split(/[^a-z0-9]+/).filter(Boolean)) kwTokens.add(tok);
  }
  const dl = Math.max(1, kwTokens.size);
  somaDl += dl;
  docInfo.set(id, { nomeNorm: norm(ico.nome), nomePartes, catPartes, dl });
}
const avgdl = somaDl / Math.max(1, N);

// BM25+ smoothed IDF
function bm25Idf(df) {
  return Math.log(1 + (N - df + 0.5) / (df + 0.5));
}

const pontos = new Map();
const cobertura = new Map(); // id -> cobertura ponderada (exato=1.0, prefixo=0.45, substring=0.2)
const somar = (id, p) => pontos.set(id, (pontos.get(id) || 0) + p);

function casaRaiz(a, b) {
  if (a === b) return true;
  const minLen = Math.min(a.length, b.length);
  return minLen >= 5 && a.slice(0, 5) === b.slice(0, 5);
}

for (let tIdx = 0; tIdx < termos.length; tIdx++) {
  const termo = termos[tIdx];
  const pesoPosicao = termos.length > 1 && tIdx === 0 ? 1.2 : 1.0;
  const exatos = indice[termo] || [];
  const melhorTf = new Map();
  const melhorQualidade = new Map(); // 1.0 = exato, 0.45 = prefixo, 0.2 = substring
  const propor = (id, tf, q) => {
    if (tf > (melhorTf.get(id) || 0)) melhorTf.set(id, tf);
    if (q > (melhorQualidade.get(id) || 0)) melhorQualidade.set(id, q);
  };

  // Match exato no índice invertido
  for (const id of exatos) {
    const info = docInfo.get(id);
    const noNome = info && info.nomePartes.some((seg) => casaRaiz(seg, termo));
    const naCat = info && info.catPartes.some((seg) => casaRaiz(seg, termo));
    propor(id, (noNome ? 1.65 : 1.15) + (naCat ? 0.35 : 0), 1.0);
  }

  // Match por prefixo / substring nas chaves do índice
  for (const [chave, ids] of Object.entries(indice)) {
    if (chave === termo) continue;
    const chaveNorm = norm(chave);
    if (chaveNorm.startsWith(termo) || (termo.length >= 5 && chaveNorm.length >= 5 && termo.startsWith(chaveNorm))) {
      for (const id of ids) propor(id, 0.55, 0.45);
    } else if (termo.length >= 4 && chaveNorm.includes(termo)) {
      for (const id of ids) propor(id, 0.25, 0.2);
    }
  }

  const df = Math.max(1, exatos.length || melhorTf.size);
  const idf = bm25Idf(df);

  for (const [id, tf] of melhorTf) {
    const { dl } = docInfo.get(id);
    const tfNorm = (tf * (K1 + 1)) / (tf + K1 * (1 - B + B * (dl / avgdl)));
    somar(id, idf * tfNorm * pesoPosicao);
    cobertura.set(id, (cobertura.get(id) || 0) + (melhorQualidade.get(id) || 0));
  }
}

// Aplica multiplicador de cobertura de termos + penalidade suave por segmentos extras no nome
const consultaSlug = norm(consulta).replace(/\s+/g, '_');
const nomesExistentes = new Set(Object.values(icones).map((i) => i.nome));

for (const [id, rawScore] of [...pontos.entries()]) {
  const { nomeNorm, nomePartes } = docInfo.get(id);
  const cov = Math.min(1, (cobertura.get(id) || 0) / Math.max(1, termos.length));
  let score = rawScore * (0.55 + 0.45 * cov);

  // Bônus por cobertura completa exata em consultas multi-termo
  if (termos.length > 1 && cov >= 0.99) score += 2.5;

  // Bônus se o nome do ícone coincide diretamente com a consulta
  if (nomeNorm === consultaSlug) score += 20;
  else if (nomeNorm.startsWith(consultaSlug)) score += 6;

  // Penalidade leve para segmentos extras no nome que não aparecem na consulta;
  // bônus leve quando o nome do ícone contém diretamente um termo da intenção
  const segmentosCasados = nomePartes.filter((seg) => termos.some((t) => casaRaiz(seg, t))).length;
  const segmentosExtras = Math.max(0, nomePartes.length - segmentosCasados);
  if (segmentosCasados > 0) score += 0.9;
  if (nomePartes.length > 1 && segmentosExtras > 0) {
    score /= 1 + 0.08 * segmentosExtras;
  }

  // Desempate de especialização quando o ícone-base existe (ex: notificacao vs notificacao_email)
  const baseExiste = nomePartes.length > 1 && nomesExistentes.has(nomePartes.slice(0, -1).join('_'));
  if (baseExiste && segmentosExtras > 0) score -= 0.8;

  pontos.set(id, score);
}

let resultados = [...pontos.entries()]
  .filter(([id]) => !colecaoFiltro || icones[id].colecao === colecaoFiltro)
  .sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0]))
  .slice(0, 8)
  .map(([id, score]) => ({ id, score, ...icones[id] }));

if (!resultados.length) {
  console.error(`Nenhum ícone corresponde a "${consulta}".`);
  console.error('Não invente um SVG. Opções: refine a busca, ou marque a lacuna com [DS-TEMP].');
  process.exit(2);
}

/* ── Saída ────────────────────────────────────────────────────────────── */

if (flags.has('--json')) {
  console.log(JSON.stringify(resultados, null, 2));
  process.exit(0);
}

if (flags.has('--html')) {
  const m = resultados[0];
  console.log(`<!-- ${m.id} · ${m.colecao}/${m.categoria} -->
<span class="icon icon--md" aria-hidden="true">
  <!-- importe: ${m.svg} -->
</span>`);
  process.exit(0);
}

const dica =
  resultados[0].colecao === 'mv-hosp'
    ? 'contexto clínico — confira se a tela é mesmo do domínio HIS'
    : 'uso geral';

console.log(`\n"${consulta}"  →  ${resultados[0].id}   (${dica})\n`);
for (const r of resultados) {
  const flag = r.anomalia ? '  ⚠ ' + r.anomalia : r.duplicadoDe ? '  ⚠ nome duplicado' : '';
  console.log(`  ${r.score.toFixed(1).padStart(6)}  ${r.nome.padEnd(30)} ${r.colecao}/${r.categoria}${flag}`);
}
console.log(`\n  svg:     ${resultados[0].svg}`);
console.log(`  figmaKey: ${resultados[0].figmaKey}`);
console.log(`  tamanhos: ${resultados[0].tamanhos.join(' · ')}   (padrão: md)\n`);
