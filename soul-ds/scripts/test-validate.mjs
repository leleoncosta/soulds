#!/usr/bin/env node
/**
 * Soul DS — test-validate.mjs
 *
 * Teste de regressão do motor de validação. Existe porque, ao escrever
 * validate.mjs, dois bugs de regex silenciosos apareceram na primeira
 * passada (id="..." casando dentro de aria-invalid="true"; motivo do
 * [DS-TEMP] vazando para o próximo comentário do arquivo). Sem este teste,
 * a próxima edição no motor pode reintroduzir qualquer um dos dois sem
 * ninguém perceber.
 *
 * Uso:  node scripts/test-validate.mjs
 */

import { execFileSync } from 'node:child_process';
import { readFileSync, writeFileSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join, dirname, isAbsolute } from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');

function rodar(fixture, extraArgs = []) {
  const caminho = isAbsolute(fixture) ? fixture : join(ROOT, 'scripts/__fixtures__', fixture);
  try {
    return JSON.parse(execFileSync('node', [join(ROOT, 'scripts/validate.mjs'), caminho, '--json', ...extraArgs], { encoding: 'utf8' }));
  } catch (e) {
    // exit code 1 é esperado quando há erro — stdout ainda tem o JSON
    return JSON.parse(e.stdout);
  }
}

const casos = [
  {
    fixture: 'sintetico.html',
    descricao: '11 casos desenhados a dedo: 6 tipos de violação real, 3 corretos, 2 escapados',
    esperado: { error: 7, warn: 0, escapado: 2 },
  },
  {
    fixture: 'soul-ds-examples.html',
    descricao: 'HTML real do projeto — 2 achados reais restantes e 0 avisos de contraste após ADR-002 (Opção A) aplicada em data/themes.json',
    esperado: { error: 2, warn: 0, escapado: 0 },
  },
  {
    fixture: join(ROOT, 'project-root/soul-ds-examples.html'),
    descricao: 'versão totalmente remediada (ADR-001 + ADR-002 Opção A): deve dar ZERO erros e ZERO avisos de contraste',
    esperado: { error: 0, warn: 0, escapado: 0 },
  },
];

let falhas = 0;

for (const caso of casos) {
  const r = rodar(caso.fixture);
  const totais = r.totais;
  const ok = Object.entries(caso.esperado).every(([k, v]) => (totais[k] || 0) === v);
  const nome = isAbsolute(caso.fixture) ? caso.fixture.split('/').slice(-2).join('/') : caso.fixture;
  console.log(`${ok ? '✓' : '✗'} ${nome} — ${caso.descricao}`);
  console.log(`    esperado: ${JSON.stringify(caso.esperado)}`);
  console.log(`    obtido:   ${JSON.stringify(totais)}`);
  if (!ok) falhas++;
}

// Casos pontuais que devem passar limpo — regressão específica dos dois bugs corrigidos
const sint = rodar('sintetico.html');
const idsEncontrados = sint.achados.map((a) => a.id + '|' + (a.linha ?? ''));

const naoDeveExistir = [
  { motivo: 'bug do id="true" dentro de aria-invalid', teste: () => sint.achados.some((a) => a.mensagem?.includes('input#true')) },
  { motivo: 'motivo do DS-TEMP vazando entre comentários', teste: () => sint.achados.some((a) => a.motivo?.includes('-->')) },
];

for (const t of naoDeveExistir) {
  const falhou = t.teste();
  console.log(`${falhou ? '✗' : '✓'} regressão: ${t.motivo}`);
  if (falhou) falhas++;
}

// RUL-1: validação de cálculo dinâmico de contraste a partir de tokens.json + themes.json
// Com ADR-002 (Opção A) aplicada em data/themes.json, nenhum dos 6 pares deve disparar aviso.
const ex = rodar('soul-ds-examples.html');
const okZeroAvisosPosAdr002 = ex.totais.warn === 0;
console.log(`${okZeroAvisosPosAdr002 ? '✓' : '✗'} RUL-1 + ADR-002: 0 avisos de contraste com temas atuais (obtido: ${ex.totais.warn})`);
if (!okZeroAvisosPosAdr002) falhas++;

// Simula regressão de token (reverte color.success para color.green.600 = #37833A, 4.18:1 < 4.5:1) e verifica detecção automática
const tmpThemes = join(tmpdir(), `soul-ds-test-themes-${process.pid}.json`);
try {
  const themesClone = JSON.parse(readFileSync(join(ROOT, 'data/themes.json'), 'utf8'));
  themesClone.tokens['color.success'].blueLight = 'color.green.600';
  writeFileSync(tmpThemes, JSON.stringify(themesClone));
  const exRegredido = rodar('soul-ds-examples.html', ['--themes', tmpThemes]);
  const warnSuccess = exRegredido.achados.find((a) => a.id === 'contraste-success-on-success-background');
  const okDetectaRegressao = Boolean(warnSuccess && warnSuccess.ratioCalculado === 4.18 && warnSuccess.fgHex === '#37833A' && exRegredido.totais.warn === 1);
  console.log(`${okDetectaRegressao ? '✓' : '✗'} RUL-1: detecta regressão dinâmica quando token cai abaixo de 4.5:1 (success = ${warnSuccess?.ratioCalculado}:1, ${warnSuccess?.fgHex})`);
  if (!okDetectaRegressao) falhas++;
} finally {
  rmSync(tmpThemes, { force: true });
}

console.log(falhas ? `\n✗ ${falhas} teste(s) falharam\n` : '\n✓ todos os testes passaram\n');
process.exit(falhas ? 1 : 0);
