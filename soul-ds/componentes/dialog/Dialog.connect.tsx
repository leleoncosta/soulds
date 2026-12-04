import { figma } from '@figma/code-connect'
import { Dialog } from './Dialog'
import { Button } from '../button/Button'

/* ───────────────────────────────────────────────────────────────────────────
   Code Connect — Mapeia o componente Figma para o código React

   Este arquivo vincula automaticamente o ComponentSet Dialog (node-id=927:32)
   do Figma com o componente Dialog.tsx do React, cobrindo as variantes
   `variant=default` (561:5433) e `variant=confirm-destructive` (927:13).
   Os botões do rodapé são instâncias do próprio componente Button.
   ─────────────────────────────────────────────────────────────────────────── */

/**
 * DEFAULT VARIANT
 */
figma.connect(
  Dialog,
  'https://www.figma.com/design/N905bwbVakikHDGQzo5aKC/Soul-DS---2026?node-id=561:5433',
  {
    props: {
      variant: 'default' as const,
      titulo: figma.string('Titulo'),
      btn: figma.boolean('btn'),
      children: figma.instance('dialog content'),
    },
    example: (props) => (
      <Dialog
        open
        onClose={() => {}}
        variant={props.variant}
        titulo={props.titulo}
        btn={props.btn}
        footer={
          <>
            <Button variant="outline" label="Secundário" />
            <Button variant="primary" label="Principal" />
          </>
        }
      >
        {props.children}
      </Dialog>
    ),
  }
)

/**
 * CONFIRM-DESTRUCTIVE VARIANT
 */
figma.connect(
  Dialog,
  'https://www.figma.com/design/N905bwbVakikHDGQzo5aKC/Soul-DS---2026?node-id=927:13',
  {
    props: {
      variant: 'confirm-destructive' as const,
      titulo: figma.string('Titulo'),
      btn: figma.boolean('btn'),
      children: figma.instance('dialog content'),
    },
    example: (props) => (
      <Dialog
        open
        onClose={() => {}}
        variant={props.variant}
        titulo={props.titulo}
        btn={props.btn}
        footer={
          <>
            <Button variant="outline" label="Cancelar" />
            <Button variant="primary" label="Excluir" />
          </>
        }
      >
        {props.children}
      </Dialog>
    ),
  }
)
