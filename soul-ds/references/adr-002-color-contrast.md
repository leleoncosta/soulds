# ADR-002 — Conformidade de Contraste de Cores WCAG 2.1 AA/AAA (TOK-2 e TOK-3)

> Status: **Aprovada e aplicada — Opção A (Conservadora)** em 2026-12-04 (`data/themes.json`, `dist/soul-ds.css` e coleção `soulds` no Figma; propagação para `project-root/tokens.css` aguardando janela coordenada com ADR-001/TOK-1).
> Data: 2026-10-01 · Achados originais: auditoria Fase 0, `TOK-1`, `TOK-2`, `TOK-3` (`ds.manifest.json`).  
> Contexto normativo: WCAG 2.1 Critérios de Sucesso 1.4.3 (Contraste Mínimo — AA: texto normal ≥ 4.5:1, texto grande ≥ 3.0:1), 1.4.11 (Contraste Não-Textual — AA: componentes de UI e limites visuais ≥ 3.0:1) e 1.4.6 (Contraste Aprimorado — AAA: texto normal ≥ 7.0:1, componentes ≥ 4.5:1).

---

## 1. Contexto e Diagnóstico Exato (Ratios Reais Calculados Hoje)

Durante a Fase 0 do Soul DS, medições estáticas apontaram vulnerabilidades críticas de contraste visual na paleta de cores entregue em produção (`project-root/tokens.css`) e nos mapeamentos semânticos (`data/themes.json`). As pendências foram registradas em `ds.manifest.json` sob as chaves **TOK-1**, **TOK-2** e **TOK-3**:

1. **TOK-1**: Sincronização pendente dos primitivos `orange.600` e `green.600` entre o Figma e `project-root/tokens.css`.
2. **TOK-2**: Mesmo com os valores corrigidos do Figma em `tokens.json`, pares de alerta e feedback (`.alert--success`, `.alert--warning`, `.alert--error`, `.alert--info`) continuam abaixo do limiar WCAG AA de 4.5:1 para texto normal.
3. **TOK-3**: Nos temas escuros (`blueDark` e `greenDark`), os tokens semânticos de feedback apontam para fundos no tom 800 (`*-800`) sobrepostos por textos/ícones no tom 600 (`*-600`) — dois tons de baixa luminância sobrepostos, gerando falhas graves de contraste (ratios entre 1.09:1 e 1.86:1).
4. **Achados transversais em Temas Claros e Green**:
   - `--color-muted-foreground` (`color.neutral.400` #A5A5A5) contra `--color-background` (`color.neutral.50` #FAFAFA) mede apenas **2.36:1** (alvo 4.5:1). Este é o token de texto secundário mais utilizado do sistema (helper text, placeholder, caption, cabeçalho de tabela).
   - `--color-border` (`color.neutral.300` #D6D6D6) contra `--color-background` mede **1.39:1** (alvo 3.0:1), tornando bordas de inputs e caixas praticamente invisíveis.
   - `--color-ring` no tema `greenLight` (`color.greensoul.600` #00A88D) contra o fundo mede **2.88:1** (alvo 3.0:1), gerando anéis de foco inacessíveis.
   - `--color-ring` no tema `blueDark` (`color.bluesoul.600` #20739A) contra o fundo dark mede **2.39:1** (alvo 3.0:1).
   - Texto de botão primário em `greenLight` (`white` sobre `greensoul.700` #008C77) mede **4.19:1** (alvo 4.5:1).
   - Texto de botão primário em `greenDark` (`white` sobre `greensoul.600` #00A88D) mede **3.01:1** (alvo 4.5:1).

### Diagnóstico Numérico Real Hoje

Todos os valores a seguir foram validados e calculados conforme a fórmula matemática de luminância relativa sRGB da especificação WCAG 2.1:

$$\text{Ratio} = \frac{L_1 + 0.05}{L_2 + 0.05}$$

| Contexto / Componente | Token Frente | Token Fundo | Hex Frente | Hex Fundo | Ratio Atual | Alvo WCAG | Status Atual |
|---|---|---|---|---|:---:|:---:|:---:|
| **Helper text / Muted** | `color.mutedForeground` | `color.background` (Light) | `#A5A5A5` | `#FAFAFA` | **2.36:1** | 4.5:1 (AA) | ❌ Reprovado |
| **Borda de Input / UI** | `color.border` | `color.background` (Light) | `#D6D6D6` | `#FAFAFA` | **1.39:1** | 3.0:1 (AA UI) | ❌ Reprovado |
| **Foco `:focus-visible` (Green Light)** | `color.ring` | `color.background` (`greenLight`) | `#00A88D` | `#FAFAFA` | **2.88:1** | 3.0:1 (AA UI) | ❌ Reprovado |
| **Foco `:focus-visible` (Blue Dark)** | `color.ring` | `color.background` (`blueDark`) | `#20739A` | `#333333` | **2.39:1** | 3.0:1 (AA UI) | ❌ Reprovado |
| **Botão Primário (Green Light)** | `color.primaryForeground` | `color.primary` (`greenLight`) | `#FFFFFF` | `#008C77` | **4.19:1** | 4.5:1 (AA) | ❌ Reprovado |
| **Botão Primário (Green Dark)** | `color.primaryForeground` | `color.primary` (`greenDark`) | `#FFFFFF` | `#00A88D` | **3.01:1** | 4.5:1 (AA) | ❌ Reprovado |
| **.alert--error (Light)** | `color.error` | `color.errorBackground` | `#D63333` | `#FEF2F2` | **4.38:1** | 4.5:1 (AA) | ❌ Reprovado |
| **.alert--success (Prod tokens.css)** | `color.green.600` (antigo) | `color.green.50` | `#43A047` | `#E8F5E9` | **2.94:1** | 4.5:1 (AA) | ❌ Crítico (< 3:1) |
| **.alert--success (tokens.json)** | `color.green.600` (Figma) | `color.green.50` | `#37833A` | `#E8F5E9` | **4.18:1** | 4.5:1 (AA) | ❌ Reprovado |
| **.alert--warning (Prod tokens.css)** | `color.orange.600` (antigo)| `color.orange.50` | `#F05406` | `#FFF7ED` | **3.31:1** | 4.5:1 (AA) | ❌ Reprovado |
| **.alert--warning (tokens.json)** | `color.orange.600` (Figma)| `color.orange.50` | `#CC4705` | `#FFF7ED` | **4.42:1** | 4.5:1 (AA) | ❌ Reprovado |
| **.alert--info (Light)** | `color.info` | `color.infoBackground` | `#0081CE` | `#EFF8FF` | **3.88:1** | 4.5:1 (AA) | ❌ Reprovado |
| **.alert--error (Dark: blue/green)** | `color.error` | `color.errorBackground` | `#D63333` | `#942020` | **1.76:1** | 4.5:1 (AA) | ❌ Ilegível |
| **.alert--success (Dark: blue/green)**| `color.success` | `color.successBackground` | `#37833A` | `#2E7D32` | **1.09:1** | 4.5:1 (AA) | ❌ Invisível |
| **.alert--warning (Dark: blue/green)**| `color.warning` | `color.warningBackground` | `#CC4705` | `#9E310E` | **1.54:1** | 4.5:1 (AA) | ❌ Ilegível |
| **.alert--info (Dark: blue/green)** | `color.info` | `color.infoBackground` | `#0081CE` | `#02568A` | **1.86:1** | 4.5:1 (AA) | ❌ Ilegível |

---

## 2. A Decisão e Opções Propostas

Apresentamos duas opções arquiteturais de resolução:

### Opção A — Conservadora (Remapeamento Semântico Estrito via Primitivos Existentes)
**Princípio:** Não cria novos valores primitivos em `data/tokens.json`. Utiliza unicamente a paleta primitiva existente (escalas 50 a 900), corrigindo as referências semânticas em `data/themes.json`.

- **Muted Foreground (Light):** Promover `color.mutedForeground` em `blueLight` e `greenLight` para `color.neutral.600` (`#575757`).
  - *Resultado:* **6.92:1** (Supera AA 4.5:1 com margem de segurança; próximo a AAA).
  - *Nota sobre a recomendação anterior da Fase 0:* O comentário em `themes.json` sugeria `neutral.500` (`#767676`) estimando 4.6:1, porém o cálculo exato WCAG revela **4.35:1** contra `#FAFAFA` (ainda falha AA). Portanto, na Opção A, o correto é `neutral.600`.
- **Border (Light):** Promover `color.border` em `blueLight` e `greenLight` para `color.neutral.500` (`#767676`).
  - *Resultado:* **4.35:1** (Supera amplamente o limiar de UI de 3.0:1).
- **Ring (Foco):**
  - Em `greenLight`: Mapear `color.ring` para `color.greensoul.700` (`#008C77`).
    - *Resultado:* **4.01:1** contra `#FAFAFA` (Supera 3.0:1 AA UI).
  - Em `blueDark`: Mapear `color.ring` para `color.bluesoul.400` (`#3FACD1`).
    - *Resultado:* **4.83:1** contra `#333333` (Supera 3.0:1 AA UI).
- **Botões Primários (Temas Green):**
  - Em `greenLight`: Mapear `color.primary` para `color.greensoul.800` (`#06695B`).
    - *Resultado:* Texto branco atinge **6.60:1** (Passa AA 4.5:1).
  - Em `greenDark`: Mapear `color.primary` para `color.greensoul.800` (`#06695B`).
    - *Resultado:* Texto branco atinge **6.60:1** (Passa AA 4.5:1).
- **Feedbacks em Temas Claros (Light Alerts):**
  - Mapear os títulos/ícones (`color.error`, `color.success`, `color.warning`, `color.info`) para a variante `*-800` da respectiva família:
    - `color.error`: `color.red.800` (`#942020`) → **7.72:1** em `red.50` (Passa **AAA**).
    - `color.success`: `color.green.800` (`#2E7D32`) → **4.56:1** em `green.50` (Passa **AA**).
    - `color.warning`: `color.orange.800` (`#9E310E`) → **6.82:1** em `orange.50` (Passa **AA**, perto de AAA).
    - `color.info`: `color.blue.800` (`#02568A`) → **7.24:1** em `blue.50` (Passa **AAA**).
- **Feedbacks em Temas Escuros (Dark Alerts — TOK-3):**
  - Inverter a convenção nos temas escuros conforme previsto em `themes.json`: manter `*-background` no tom `*-800` e mapear os elementos de texto/ícone/borda para tons claros:
    - `color.error` em Dark: `color.red.200` (`#FCCCCC`) → **5.89:1** em `red.800` (Passa **AA**).
    - `color.warning` em Dark: `color.orange.200` (`#FFD6A8`) → **5.32:1** em `orange.800` (Passa **AA**).
    - `color.info` em Dark: `color.blue.200` (`#B8E4FF`) → **5.77:1** em `blue.800` (Passa **AA**).
    - `color.success` em Dark: Como `green.200` (`#A5D6A7`) contra `green.800` (`#2E7D32`) atinge apenas **3.12:1** (falha texto), a Opção A adota `color.green.50` (`#E8F5E9`), atingindo **4.56:1** (Passa **AA**).

---

### Opção B — Refinada (Ajuste Fino de Primitivos e Cores Dedicadas)
**Princípio:** Preserva maior fidelidade às nuances originais de design, introduzindo novos tons primitivos específicos ou ajustando valores hexadecimais para atingir a meta exata de acessibilidade sem escurecer excessivamente elementos visuais.

- **Muted Foreground (Light):** Ajustar o primitivo `color.neutral.500` de `#767676` para `#717171` (ou criar `neutral.550` com `#717171`).
  - *Resultado:* **4.68:1** (Atinge AA com suavidade visual maior que o tom 600 `#575757`).
- **Border (Light):** Adicionar o primitivo `color.neutral.450` com valor `#8C8C8C`.
  - *Resultado:* **3.22:1** (Borda sutil, perfeitamente audível acima do piso 3.0:1 de UI).
- **Feedbacks em Temas Claros (Ajuste no tom 600):**
  - Ajustar ligeiramente os valores da escala 600 para que atinjam ≥ 4.5:1 diretamente contra o fundo 50:
    - `red.600`: Ajustar de `#D63333` para `#C82323` → **5.16:1** em `red.50` (Passa AA).
    - `green.600`: Ajustar de `#37833A` para `#27702A` → **5.43:1** em `green.50` (Passa AA).
    - `orange.600`: Ajustar de `#CC4705` para `#BA3E00` → **5.24:1** em `orange.50` (Passa AA).
    - `blue.600`: Ajustar de `#0081CE` para `#006DB0` → **5.12:1** em `blue.50` (Passa AA).
- **Feedbacks em Temas Escuros (Adição de `green.900`):**
  - Adicionar o primitivo `color.green.900` (`#1B5E20`) para servir de `successBackground` em dark mode.
  - Com `green.200` (`#A5D6A7`) sobre `#1B5E20`, o ratio passa para **4.79:1** (Passa AA com consistência perfeita ao lado de `red.200`, `orange.200` e `blue.200`).
- **Botão Primário em Dark Mode (Estilo Neon / Alto Impacto):**
  - Mapear `primary` para `color.greensoul.300` (`#4AFED5`) com `primaryForeground` em `color.neutral.900` (`#1A1A1A`).
  - *Resultado:* **13.62:1** (Nível **AAA** absoluto, estética moderna de dark mode).

---

### Análise de Trade-offs entre as Opções

| Critério | Opção A (Conservadora) | Opção B (Refinada) |
|---|---|---|
| **Impacto no Figma** | **Zero novas variáveis.** Apenas remapeia modos da coleção `soulds`. | Exige adicionar `green.900`, `neutral.450` e atualizar 4 valores hex na coleção `primitives`. |
| **Complexidade de Implementação** | Muito baixa. Altera apenas `data/themes.json`. | Média. Altera `data/tokens.json`, `data/themes.json` e requer atualização no arquivo Figma. |
| **Estética Visual** | Elementos como borders e muted text ficam com peso visual mais escuro e marcado. | Maior equilíbrio tonal, preservando suavidade onde permitido. |
| **Garantia de Acessibilidade** | 100% de conformidade com todos os pares acima de AA (vários AAA). | 100% de conformidade com todos os pares acima de AA (vários AAA). |
| **Recomendação** | **Recomendada para aplicação imediata (Fast Track).** | Recomendada para a próxima iteração com o time de Produto/Design. |

---

## 3. Tabela Comparativa Completa: Antes → Depois

A tabela a seguir apresenta os ratios exatos calculados matematicamente para cada par ofensor:

| Token Semântico | Tema | Par de Contraste | Valor Atual (Hex) | Ratio Atual | Status Atual | Opção A (Hex) | Ratio Opção A | Status A | Opção B (Hex) | Ratio Opção B | Status B |
|---|---|---|---|:---:|:---:|---|:---:|:---:|---|:---:|:---:|
| `color.mutedForeground` | `blueLight` / `greenLight` | Texto sobre fundo | `#A5A5A5` / `#FAFAFA` | 2.36:1 | ❌ Reprovado | `#575757` / `#FAFAFA` | **6.92:1** | ✅ AA | `#717171` / `#FAFAFA` | **4.68:1** | ✅ AA |
| `color.mutedForeground` | `blueDark` / `greenDark` | Texto sobre fundo dark | `#A5A5A5` / `#333333` | 5.13:1 | ✅ AA | `#A5A5A5` / `#333333` | **5.13:1** | ✅ AA | `#D6D6D6` / `#333333` | **8.69:1** | 🏆 AAA |
| `color.border` | `blueLight` / `greenLight` | Borda sobre fundo | `#D6D6D6` / `#FAFAFA` | 1.39:1 | ❌ Reprovado | `#767676` / `#FAFAFA` | **4.35:1** | ✅ AA UI | `#8C8C8C` / `#FAFAFA` | **3.22:1** | ✅ AA UI |
| `color.border` | `blueDark` / `greenDark` | Borda sobre fundo dark | `#D6D6D6` / `#333333` | 8.69:1 | 🏆 AAA | `#D6D6D6` / `#333333` | **8.69:1** | 🏆 AAA | `#A5A5A5` / `#333333` | **5.13:1** | ✅ AA UI |
| `color.ring` | `greenLight` | Foco sobre fundo | `#00A88D` / `#FAFAFA` | 2.88:1 | ❌ Reprovado | `#008C77` / `#FAFAFA` | **4.01:1** | ✅ AA UI | `#008C77` / `#FAFAFA` | **4.01:1** | ✅ AA UI |
| `color.ring` | `blueDark` | Foco sobre fundo dark | `#20739A` / `#333333` | 2.39:1 | ❌ Reprovado | `#3FACD1` / `#333333` | **4.83:1** | ✅ AA UI | `#7CCBE4` / `#333333` | **6.93:1** | ✅ AA UI |
| `color.primary` (Frente) | `greenLight` | Texto botão primário | `#FFFFFF` / `#008C77` | 4.19:1 | ❌ Reprovado | `#FFFFFF` / `#06695B` | **6.60:1** | ✅ AA | `#FFFFFF` / `#06695B` | **6.60:1** | ✅ AA |
| `color.primary` (Frente) | `greenDark` | Texto botão primário | `#FFFFFF` / `#00A88D` | 3.01:1 | ❌ Reprovado | `#FFFFFF` / `#06695B` | **6.60:1** | ✅ AA | `#1A1A1A` / `#4AFED5` | **13.62:1** | 🏆 AAA |
| `color.error` | `blueLight` / `greenLight` | Título alerta erro | `#D63333` / `#FEF2F2` | 4.38:1 | ❌ Reprovado | `#942020` / `#FEF2F2` | **7.72:1** | 🏆 AAA | `#C82323` / `#FEF2F2` | **5.16:1** | ✅ AA |
| `color.success` | `blueLight` / `greenLight` | Título alerta sucesso | `#37833A` / `#E8F5E9` | 4.18:1 | ❌ Reprovado | `#2E7D32` / `#E8F5E9` | **4.56:1** | ✅ AA | `#27702A` / `#E8F5E9` | **5.43:1** | ✅ AA |
| `color.warning` | `blueLight` / `greenLight` | Título alerta aviso | `#CC4705` / `#FFF7ED` | 4.42:1 | ❌ Reprovado | `#9E310E` / `#FFF7ED` | **6.82:1** | ✅ AA | `#BA3E00` / `#FFF7ED` | **5.24:1** | ✅ AA |
| `color.info` | `blueLight` / `greenLight` | Título alerta info | `#0081CE` / `#EFF8FF` | 3.88:1 | ❌ Reprovado | `#02568A` / `#EFF8FF` | **7.24:1** | 🏆 AAA | `#006DB0` / `#EFF8FF` | **5.12:1** | ✅ AA |
| `color.error` | `blueDark` / `greenDark` | Título alerta erro dark | `#D63333` / `#942020` | 1.76:1 | ❌ Reprovado | `#FCCCCC` / `#942020` | **5.89:1** | ✅ AA | `#FCCCCC` / `#942020` | **5.89:1** | ✅ AA |
| `color.success` | `blueDark` / `greenDark` | Título alerta sucesso dark| `#37833A` / `#2E7D32` | 1.09:1 | ❌ Reprovado | `#E8F5E9` / `#2E7D32` | **4.56:1** | ✅ AA | `#A5D6A7` / `#1B5E20` | **4.79:1** | ✅ AA |
| `color.warning` | `blueDark` / `greenDark` | Título alerta aviso dark | `#CC4705` / `#9E310E` | 1.54:1 | ❌ Reprovado | `#FFD6A8` / `#9E310E` | **5.32:1** | ✅ AA | `#FFD6A8` / `#9E310E` | **5.32:1** | ✅ AA |
| `color.info` | `blueDark` / `greenDark` | Título alerta info dark | `#0081CE` / `#02568A` | 1.86:1 | ❌ Reprovado | `#B8E4FF` / `#02568A` | **5.77:1** | ✅ AA | `#B8E4FF` / `#02568A` | **5.77:1** | ✅ AA |

---

## 4. Impacto Esperado e Casos de Uso Críticos

1. **Helper Text e Formulários (`--color-muted-foreground`):**
   - No estado atual, instruções de preenchimento e mensagens auxiliares de validação sob campos de input estão praticamente ilegíveis para usuários com baixa sensibilidade a contraste ou operando em monitores de baixa fidelidade (2.36:1).
   - Com a alteração, o contraste sobe para **6.92:1** (Opção A) ou **4.68:1** (Opção B), garantindo conformidade legal e eliminando barreiras cognitivas em telas médicas e administrativas críticas.
2. **Entradas de Dados e Acessibilidade de Foco (`--color-border` e `--color-ring`):**
   - O campo de input ganha delimitação visível imediata (1.39:1 → 4.35:1), permitindo identificação instantânea de áreas clicáveis/tocáveis.
   - O indicador de foco no tema Green e Blue Dark passa a ser perceptível (2.88:1 / 2.39:1 → > 4:1), cumprindo WCAG 2.4.7 e 1.4.11.
3. **Banners e Notificações (`.alert` / `.status`):**
   - Em light mode, os títulos (`.alert__title`) deixam de falhar os 4.5:1.
   - Em dark mode, resolve-se o apagão de contraste onde mensagens de erro e sucesso estavam virtualmente camufladas no fundo do banner.

---

## 5. Plano de Aplicação Pós-Aprovação (Alinhado à Janela TOK-1 / ADR-001)

A execução prática deste ADR não deve ocorrer isoladamente em commits dispersos, para evitar divergência de estado em produção. A janela ideal coincide com a execução do **TOK-1** e do **ADR-001**:

### Roteiro de Implantação

1. **Aprovação do Design System Core:**
   - Escolha formal entre **Opção A** (conservadora, rápida, zero impacto em primitivos) ou **Opção B** (refinada, exige atualização no Figma).
2. **Fase 1 — Atualização das Fontes de Verdade:**
   - Atualizar `data/themes.json` com os novos apontamentos de tokens semânticos por tema.
   - Se aprovada a Opção B, atualizar também `data/tokens.json` (`primitives`) e propagar para a coleção do Figma correspondente.
3. **Fase 2 — Geração e Compilação dos Artefatos:**
   - Executar `npm run build` (`node scripts/build-css.mjs`) para regenerar `dist/soul-ds.css`.
   - Executar `npm run verify:tokens` e `npm test` para assegurar que nenhum contrato quebrou.
4. **Fase 3 — Aplicação Coordenada em Produção (`project-root/`):**
   - Realizar a atualização simultânea de `project-root/tokens.css` com:
     - As resoluções de espaçamento (ADR-001).
     - A sincronização dos valores primitivos de `orange.600` e `green.600` (TOK-1).
     - Os remapeamentos de contraste definidos neste ADR-002 (TOK-2 e TOK-3).
5. **Fase 4 — QA Visual e Validação Automatizada:**
   - Executar `node scripts/validate.mjs project-root/soul-ds-examples.html`.
   - Inspecionar visualmente os componentes `alert`, `input`, `button` e `badge` nos 4 modos temáticos (`blueLight`, `blueDark`, `greenLight`, `greenDark`).
