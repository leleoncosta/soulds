import { figma } from '@figma/code-connect'
import { CellSlot } from './CellSlot'

/* ───────────────────────────────────────────────────────────────────────────
   Code Connect — Mapeia o componente Figma para o código React

   Átomo de composição interna usado por Celulas (variant="slot").
   ─────────────────────────────────────────────────────────────────────────── */

figma.connect(
  CellSlot,
  'https://www.figma.com/design/N905bwbVakikHDGQzo5aKC/Soul-DS---2026?node-id=323:176',
  {
    props: {
      children: figma.children('*'),
    },
    example: (props) => <CellSlot>{props.children}</CellSlot>,
  }
)
