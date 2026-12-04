#!/usr/bin/env node
/**
 * Soul DS — test-find-icon.mjs
 *
 * Teste de regressão da busca de ícones (BM25 + cobertura de termos).
 * Garante resolução correta dos 3 casos problemáticos documentados na Fase 1
 * e preserva consultas clínicas sensíveis e de UI geral.
 *
 * Uso:  node scripts/test-find-icon.mjs
 */

import { execFileSync } from 'node:child_process';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');

function buscar(consulta, extraArgs = []) {
  const out = execFileSync('node', [join(ROOT, 'scripts/find-icon.mjs'), consulta, '--json', ...extraArgs], {
    encoding: 'utf8',
  });
  return JSON.parse(out);
}

const casos = [
  // Os 3 casos antes falhos em ds.manifest.json → validacao.bateriaDeBusca.limitacaoConhecida
  { consulta: 'agendar horario', esperados: ['adicionar_horario'] },
  { consulta: 'fechar janela', esperados: ['fechar'] },
  { consulta: 'prescrever remedio', esperados: ['prescricao'] },

  // Casos clínicos sensíveis (dosagem, alergia, leito, isolamento)
  { consulta: 'cama do paciente', esperados: ['leito'] },
  { consulta: 'dose excessiva', esperados: ['superdosagem'] },
  { consulta: 'alergia', esperados: ['alergia'] },
  { consulta: 'paciente isolado', esperados: ['isolamento_prescricao', 'leito_isolamento', 'isolamento'] },

  // UI geral e desempate de especificidade
  { consulta: 'notificacao', esperados: ['notificacao'] },
  { consulta: 'senha de acesso', esperados: ['chave', 'senha_alterar'] },
  { consulta: 'salvar', esperados: ['salvar'] },
  { consulta: 'excluir', esperados: ['excluir'] },
];

let falhas = 0;

for (const caso of casos) {
  const res = buscar(caso.consulta);
  const top = res[0];
  const ok = Boolean(top && caso.esperados.includes(top.nome));
  console.log(
    `${ok ? '✓' : '✗'} "${caso.consulta}" → ${top ? `${top.nome} (${top.score.toFixed(2)})` : 'nenhum'} [esperado: ${caso.esperados.join(' | ')}]`
  );
  if (!ok) {
    console.log(`    top 3: ${res.slice(0, 3).map((r) => `${r.nome}:${r.score.toFixed(2)}`).join(', ')}`);
    falhas++;
  }
}

console.log(falhas ? `\n✗ ${falhas} consulta(s) falharam\n` : '\n✓ todos os testes de busca de ícones passaram\n');
process.exit(falhas ? 1 : 0);
