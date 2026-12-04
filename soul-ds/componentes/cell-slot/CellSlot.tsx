import React from 'react'
import './CellSlot.css'

export interface CellSlotProps extends React.HTMLAttributes<HTMLDivElement> {
  /** Conteúdo injetado no slot (ex.: Chips, Button, Avatar ou badges de status) */
  children?: React.ReactNode
  /** Classe CSS adicional */
  className?: string
}

/**
 * Componente CellSlot da Soul DS
 *
 * Contêiner de slot genérico usado internamente pelo componente `Celulas`
 * (`variant="slot"`).
 *
 * ⚠️ Não use isoladamente fora do contexto de `celulas` — é um átomo de
 * composição interna, não standalone (ver `rules.mustNot` em `components.json`).
 *
 * @example
 * <CellSlot>
 *   <Chips variant="success" texto="Ativo" />
 * </CellSlot>
 */
export const CellSlot = React.forwardRef<HTMLDivElement, CellSlotProps>(
  ({ children, className = '', ...rest }, ref) => {
    const finalClassName = ['cell-slot', className].filter(Boolean).join(' ')

    return (
      <div ref={ref} className={finalClassName} {...rest}>
        {children}
      </div>
    )
  }
)

CellSlot.displayName = 'CellSlot'
