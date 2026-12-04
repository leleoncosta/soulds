# CellSlot — Soul DS

Contêiner de slot genérico usado internamente pelo componente `celulas`.

> ⚠️ **Átomo de composição interna.** Não use `CellSlot` isoladamente fora do contexto de
> `celulas` — ver regra `mustNot` abaixo.

## 📋 Variantes e estados

Este componente não possui variantes nem estados próprios — atua exclusivamente como contêiner
flexível para injeção de conteúdo (ex.: `Chips`, `Avatar`, `Button`) dentro de
`<Celulas variant="slot">`.

## 📖 Uso

```tsx
import { CellSlot } from '@/componentes/cell-slot'
import { Chips } from '@/componentes/chips'

<CellSlot>
  <Chips variant="success" texto="Ativo" />
</CellSlot>
```

## 🎨 Props

### `children?: ReactNode`

Conteúdo injetado no slot (mapeado para a propriedade `slot` no Figma).

### `className?: string`

Classes CSS adicionais aplicadas ao contêiner `.cell-slot`.

Demais props de `HTMLAttributes<HTMLDivElement>` são repassadas diretamente ao elemento `<div>`.

## ♿ Acessibilidade

- O `CellSlot` é um contêiner estrutural neutro (`<div>` sem role interativo) para não interferir na
  semântica de `<td>`/`<th>` do componente pai `Celulas`.
- A acessibilidade do conteúdo injetado (ex.: `aria-label` em botões de ação ou contraste em chips)
  é responsabilidade do componente filho inserido no slot.

## 🎨 Tokens e Customização

```css
--spacing-4    /* espaçamento entre elementos múltiplos no slot */
```

## 📝 Regras (copiadas de `components.json`)

**must:**
- _(nenhuma regra obrigatória adicional registrada no contrato)_

**mustNot:**
- Usar isoladamente fora do contexto de celulas — é um átomo de composição interna, não standalone

## 🚨 Pendências conhecidas

- Interno — não expor como componente selecionável em UI de composição.

## 📝 Referências

- [Componentes.json](../../data/components.json) — Contrato e status
- [Celulas](../celulas/README.md) — Componente pai que consome `CellSlot`
- [WCAG Accessibility Guidelines](https://www.w3.org/WAI/WCAG21/quickref/) — Padrões acessibilidade
