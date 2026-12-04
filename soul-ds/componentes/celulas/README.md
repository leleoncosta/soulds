# Celulas — Soul DS

Célula reutilizável para composição de tabelas e grids de dados.

## 📋 Variantes

| Variante | Elemento HTML | Dimensão base | Uso |
|---|---|---|---|
| `header` | `<th scope="col">` | h 32px, pad 8px | Cabeçalho da coluna (texto SemiBold + ícones 16×16) |
| `default` | `<td>` | h 32px, pad 8px | Dado textual com ícone opcional à esquerda **ou** direita |
| `check` | `<td>` | 32×32, centralizado | Coluna de seleção múltipla (usa `Check` `size="sm"`) |
| `slot` | `<td>` | h 32px, pad 6px 8px | Conteúdo customizado envolvido pelo átomo interno `CellSlot` (ex.: `Chips`) |
| `icons` | `<td>` | min 32×32, centralizado | Coluna de ícones ou botões de ação (16×16) |

## 📖 Uso

```tsx
import { Celulas } from '@/componentes/celulas'
import { Chips } from '@/componentes/chips'

<table>
  <thead>
    <tr>
      <Celulas variant="check" label="Selecionar todos" />
      <Celulas variant="header" label="Paciente" iconDireita />
      <Celulas variant="header" label="Status" />
    </tr>
  </thead>
  <tbody>
    <tr>
      <Celulas variant="check" label="Selecionar Maria Silva" />
      <Celulas variant="default" label="Maria Silva" />
      <Celulas variant="slot">
        <Chips variant="success" texto="Ativo" />
      </Celulas>
    </tr>
  </tbody>
</table>
```

## 🎨 Props

### `variant?: CelulasVariant`

- Tipo: `'header' | 'check' | 'slot' | 'default' | 'icons'`
- Padrão: `'default'`

### `label?: string`

Texto exibido em `variant="header"` e `variant="default"`. Em `variant="check"`, atua como
`aria-label` acessível do checkbox.

- Padrão: `'Texto'`

### `iconEsquerda?: boolean` / `iconDireita?: boolean`

Exibe ícone à esquerda ou à direita do texto em `variant="header"` e `variant="default"`. Em
`variant="default"`, `iconEsquerda` e `iconDireita` não são renderizados simultaneamente (regra
`mustNot`).

### `leftIcon?: ReactNode` / `rightIcon?: ReactNode`

Substitui o ícone padrão (`mv-basico/setas/seta_baixo_simples`).

### `checked?: boolean` / `defaultChecked?: boolean` / `onCheckedChange?: (checked: boolean) => void` / `disabled?: boolean`

Props de controle repassadas ao componente `Check` (`size="sm"`) quando `variant="check"`.

### `children?: ReactNode`

- Em `variant="slot"`, é envolvido automaticamente por `CellSlot`.
- Em `variant="icons"`, permite passar botões/ícones de ação customizados (padrão: ícone `editar`).

### `className?: string`

Classes CSS adicionais aplicadas ao `<th>` ou `<td>`.

## ♿ Acessibilidade

- **WCAG 1.3.1**: `variant="header"` renderiza `<th scope="col">` (sobrescrevível via prop `scope`).
- `variant="check"` fornece `aria-label` obrigatório no checkbox (via `label`, fallback `"Selecionar linha"`), nunca deixando o controle sem nome acessível.
- Botões de ação com a classe `.celula__icon-btn` recebem `:focus-visible` com `var(--color-ring)`.
- Ícones decorativos usam `aria-hidden="true"` e `focusable="false"`.

## 🎨 Tokens e Customização

```css
--color-background          /* fundo da célula */
--color-foreground          /* texto da célula e cabeçalho */
--color-primary             /* cor dos ícones 16×16 */
--color-border              /* borda inferior das células de dados */
--color-muted-foreground    /* borda inferior do header e ícone desabilitado */
--color-ring                /* outline de foco em botões de ação */
--border-width-1
--radius-2
--spacing-0 / -6 / -8
--font-family-base
--font-size-sm
--font-weight-regular / -semibold
--line-height-normal
```

## 📝 Regras (copiadas de `components.json`)

**must:**
- variant=header na primeira linha de toda tabela, com label descritivo da coluna
- variant=check apenas na coluna de seleção múltipla

**mustNot:**
- icon esquerda e icon direita simultâneos em variant=default

## 🚨 Pendências conhecidas

- O padding vertical de `variant="slot"` no Figma é `7px 8px` (fora da escala de tokens); o CSS usa `var(--spacing-6) var(--spacing-8)` com `height: 32px` e `box-sizing: border-box` para manter a altura estrutural exata de 32px sem valores hardcoded fora da escala.
- Ainda não existe o organism `table` que compõe cabeçalho, zebra e paginação sobre `Celulas` (pendência `CMP-8`).

## 📝 Referências

- [Componentes.json](../../data/components.json) — Contrato e status
- [CellSlot](../cell-slot/README.md) — Átomo interno usado em `variant="slot"`
- [Check](../check/README.md) — Checkbox usado em `variant="check"`
- [WCAG Accessibility Guidelines](https://www.w3.org/WAI/WCAG21/quickref/) — Padrões acessibilidade
