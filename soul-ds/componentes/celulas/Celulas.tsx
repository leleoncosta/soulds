import React from 'react'
import './Celulas.css'
import { Check } from '../check/Check'
import { CellSlot } from '../cell-slot/CellSlot'

export type CelulasVariant = 'header' | 'check' | 'slot' | 'default' | 'icons'

export interface CelulasProps extends Omit<React.ThHTMLAttributes<HTMLTableCellElement>, 'children'> {
  /** Variante visual e semântica da célula */
  variant?: CelulasVariant
  /** Texto da célula (usado em variant="header" e variant="default"; fallback de aria-label em variant="check") */
  label?: string
  /** Exibe ícone à esquerda do texto em variant="header" e variant="default" */
  iconEsquerda?: boolean
  /** Exibe ícone à direita do texto em variant="header" e variant="default" (não combinar com iconEsquerda em variant="default") */
  iconDireita?: boolean
  /** Ícone customizado à esquerda */
  leftIcon?: React.ReactNode
  /** Ícone customizado à direita */
  rightIcon?: React.ReactNode
  /** Estado marcado do checkbox em variant="check" (controlado) */
  checked?: boolean
  /** Estado inicial marcado do checkbox em variant="check" (não controlado) */
  defaultChecked?: boolean
  /** Callback de alteração do checkbox em variant="check" */
  onCheckedChange?: (checked: boolean) => void
  /** Desabilita o checkbox em variant="check" */
  disabled?: boolean
  /** Conteúdo customizado: injetado em CellSlot quando variant="slot" ou ações quando variant="icons" */
  children?: React.ReactNode
  /** Classe CSS adicional */
  className?: string
}

function SetaBaixoSimplesIcon() {
  // ícone resolvido via find-icon.mjs "seta baixo" → mv-basico/setas/seta_baixo_simples
  return (
    <svg viewBox="0 0 20 20" fill="none" aria-hidden="true" focusable="false" xmlns="http://www.w3.org/2000/svg">
      <path
        d="M16.1333 5.06665L10 11.2L3.86667 5.06665L2 6.93332L10 14.9333L18 6.93332L16.1333 5.06665Z"
        fill="currentColor"
      />
    </svg>
  )
}

function EditarIcon() {
  // ícone resolvido via find-icon.mjs "editar" → mv-basico/acao/editar
  return (
    <svg viewBox="0 0 20 20" fill="none" aria-hidden="true" focusable="false" xmlns="http://www.w3.org/2000/svg">
      <path
        d="M2 14.7111V18H5.37778L15.1556 8.13333L11.7778 4.75556L2 14.7111ZM17.7333 5.55556C18.0889 5.2 18.0889 4.66667 17.7333 4.31111L15.6889 2.26667C15.3333 1.91111 14.8 1.91111 14.4444 2.26667L12.8444 3.86667L16.2222 7.24444C16.1333 7.24444 17.7333 5.55556 17.7333 5.55556Z"
        fill="currentColor"
      />
    </svg>
  )
}

/**
 * Componente Celulas da Soul DS
 *
 * Célula reutilizável para composição de tabelas e grids de dados.
 *
 * - `variant="header"` renderiza `<th scope="col">` (WCAG 1.3.1).
 * - `variant="check"` renderiza `Check` (`size="sm"`) apenas para colunas de seleção múltipla.
 * - `variant="slot"` envolve `children` no átomo interno `CellSlot`.
 * - `variant="default"` não permite `iconEsquerda` e `iconDireita` simultâneos (regra `mustNot`).
 *
 * @example
 * <Celulas variant="header" label="Paciente" iconDireita />
 * <Celulas variant="default" label="Maria Silva" />
 * <Celulas variant="check" label="Selecionar Maria Silva" />
 * <Celulas variant="slot"><Chips variant="success" texto="Ativo" /></Celulas>
 * <Celulas variant="icons"><button type="button" className="celula__icon-btn" aria-label="Editar">...</button></Celulas>
 */
export const Celulas = React.forwardRef<HTMLTableCellElement, CelulasProps>(
  (
    {
      variant = 'default',
      label = 'Texto',
      iconEsquerda = false,
      iconDireita = false,
      leftIcon,
      rightIcon,
      checked,
      defaultChecked,
      onCheckedChange,
      disabled = false,
      children,
      scope,
      className = '',
      ...rest
    },
    ref
  ) => {
    const finalClassName = ['celula', `celula--${variant}`, className].filter(Boolean).join(' ')

    // Regra mustNot do contrato: nunca exibir iconEsquerda e iconDireita simultâneos em variant="default"
    const showLeftIcon = iconEsquerda
    const showRightIcon = iconDireita && !(variant === 'default' && iconEsquerda)

    let content: React.ReactNode

    if (variant === 'check') {
      content = (
        <div className="celula__conteudo">
          <Check
            size="sm"
            checked={checked}
            defaultChecked={defaultChecked}
            disabled={disabled}
            aria-label={label || 'Selecionar linha'}
            onChange={(e) => onCheckedChange?.(e.target.checked)}
          />
        </div>
      )
    } else if (variant === 'slot') {
      content = (
        <div className="celula__conteudo">
          <CellSlot>{children}</CellSlot>
        </div>
      )
    } else if (variant === 'icons') {
      content = (
        <div className="celula__conteudo">
          {children ?? (
            <span className="celula__icon" aria-hidden="true">
              <EditarIcon />
            </span>
          )}
        </div>
      )
    } else {
      content = (
        <div className="celula__conteudo">
          {showLeftIcon && (
            <span className="celula__icon" aria-hidden="true">
              {leftIcon ?? <SetaBaixoSimplesIcon />}
            </span>
          )}
          <span className="celula__label">{label}</span>
          {showRightIcon && (
            <span className="celula__icon" aria-hidden="true">
              {rightIcon ?? <SetaBaixoSimplesIcon />}
            </span>
          )}
        </div>
      )
    }

    if (variant === 'header') {
      return (
        <th ref={ref} scope={scope ?? 'col'} className={finalClassName} {...rest}>
          {content}
        </th>
      )
    }

    return (
      <td ref={ref} className={finalClassName} {...rest}>
        {content}
      </td>
    )
  }
)

Celulas.displayName = 'Celulas'
