import { figma } from '@figma/code-connect'
import { InputCalendar } from './InputCalendar'

/* ───────────────────────────────────────────────────────────────────────────
   Code Connect — Mapeia o componente Figma para o código React

   Este arquivo vincula automaticamente o componente InputCalendar do Figma
   (Component Set 534:2267 — CMP-4: prop `state` com valores inativo/ativo)
   com o componente InputCalendar.tsx do React.
   ─────────────────────────────────────────────────────────────────────────── */

/**
 * STATE: inativo (fechado)
 */
figma.connect(
  InputCalendar,
  'https://www.figma.com/design/N905bwbVakikHDGQzo5aKC/Soul-DS---2026?node-id=534:2266',
  {
    props: {
      state: 'inativo' as const,
    },
    example: (props) => <InputCalendar label="Data" placeholder="dd/mm/aaaa" {...props} />,
  }
)

/**
 * STATE: ativo (calendário aberto)
 */
figma.connect(
  InputCalendar,
  'https://www.figma.com/design/N905bwbVakikHDGQzo5aKC/Soul-DS---2026?node-id=534:2268',
  {
    props: {
      state: 'ativo' as const,
    },
    example: (props) => <InputCalendar label="Data" placeholder="dd/mm/aaaa" {...props} />,
  }
)
