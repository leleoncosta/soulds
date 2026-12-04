import { figma } from '@figma/code-connect'
import { Celulas } from './Celulas'

/* ───────────────────────────────────────────────────────────────────────────
   Code Connect — Mapeia o componente Figma para o código React

   Este arquivo vincula automaticamente o componente Celulas do Figma
   (Component Set 321:48 — 5 variantes: header, default, icons, check, slot)
   com o componente Celulas.tsx do React.
   ─────────────────────────────────────────────────────────────────────────── */

/**
 * VARIANT: header
 */
figma.connect(
  Celulas,
  'https://www.figma.com/design/N905bwbVakikHDGQzo5aKC/Soul-DS---2026?node-id=321:47',
  {
    props: {
      variant: 'header' as const,
      label: figma.string('Label'),
      iconEsquerda: figma.boolean('icon esquerda'),
      iconDireita: figma.boolean('icon direita'),
    },
    example: (props) => <Celulas {...props} />,
  }
)

/**
 * VARIANT: default
 */
figma.connect(
  Celulas,
  'https://www.figma.com/design/N905bwbVakikHDGQzo5aKC/Soul-DS---2026?node-id=321:46',
  {
    props: {
      variant: 'default' as const,
      label: figma.string('Label'),
      iconEsquerda: figma.boolean('icon esquerda'),
      iconDireita: figma.boolean('icon direita'),
    },
    example: (props) => <Celulas {...props} />,
  }
)

/**
 * VARIANT: icons
 */
figma.connect(
  Celulas,
  'https://www.figma.com/design/N905bwbVakikHDGQzo5aKC/Soul-DS---2026?node-id=322:161',
  {
    props: {
      variant: 'icons' as const,
    },
    example: (props) => <Celulas {...props} />,
  }
)

/**
 * VARIANT: check
 */
figma.connect(
  Celulas,
  'https://www.figma.com/design/N905bwbVakikHDGQzo5aKC/Soul-DS---2026?node-id=325:300',
  {
    props: {
      variant: 'check' as const,
    },
    example: (props) => <Celulas {...props} label="Selecionar linha" />,
  }
)

/**
 * VARIANT: slot
 */
figma.connect(
  Celulas,
  'https://www.figma.com/design/N905bwbVakikHDGQzo5aKC/Soul-DS---2026?node-id=332:558',
  {
    props: {
      variant: 'slot' as const,
      children: figma.children('*'),
    },
    example: (props) => <Celulas variant={props.variant}>{props.children}</Celulas>,
  }
)
