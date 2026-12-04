import React, { useEffect, useId, useRef, useState } from 'react'
import './InputCalendar.css'
import { Input } from '../input/Input'
import { Calendario } from '../calendario/Calendario'

export type InputCalendarState = 'inativo' | 'ativo'

export interface InputCalendarProps {
  /** Rótulo do campo — sempre obrigatório (herda regra mustNot do Input) */
  label: string
  /** Exibe o rótulo visivelmente. Quando false, mantém o rótulo acessível via sr-only */
  hasLabel?: boolean
  /** Marca o campo como obrigatório — asterisco visual + required + aria-required */
  obrigatorio?: boolean
  /** Exibe o texto auxiliar abaixo do campo */
  hint?: boolean
  /** Texto auxiliar (explica o problema quando error=true) */
  textoAuxiliar?: string
  /** Estado de validação com erro */
  error?: boolean
  /** Texto de sugestão quando o campo está vazio */
  placeholder?: string
  /** Data selecionada (modo controlado) */
  value?: Date
  /** Data selecionada inicial (modo não controlado) */
  defaultValue?: Date
  /** Callback disparado ao selecionar ou digitar uma data válida (ou limpar o campo) */
  onChange?: (date: Date | undefined) => void
  /** Data mínima selecionável no calendário */
  minDate?: Date
  /** Data máxima selecionável no calendário */
  maxDate?: Date
  /** Estado de abertura do calendário (modo controlado: 'inativo' = fechado, 'ativo' = aberto) */
  state?: InputCalendarState
  /** Estado inicial de abertura (modo não controlado) */
  defaultState?: InputCalendarState
  /** Callback disparado quando o calendário abre ou fecha */
  onStateChange?: (state: InputCalendarState) => void
  /** Desabilita o campo e o botão do calendário */
  disabled?: boolean
  /** ID do input interno */
  id?: string
  /** Nome do campo para submissão de formulário */
  name?: string
  /** Classe CSS adicional no contêiner externo */
  className?: string
}

function CalendarioIcon() {
  // ícone resolvido via find-icon.mjs "calendario" → mv-basico/agenda/calendario
  return (
    <svg viewBox="0 0 20 20" fill="none" aria-hidden="true" focusable="false" xmlns="http://www.w3.org/2000/svg">
      <path
        d="M7.60005 9.2H6.00005V10.8H7.60005V9.2ZM10.8 9.2H9.20005V10.8H10.8V9.2ZM14 9.2H12.4V10.8H14V9.2ZM7.60005 12.4H6.00005V14H7.60005V12.4ZM10.8 12.4H9.20005V14H10.8V12.4ZM14 12.4H12.4V14H14V12.4ZM15.6 3.6H14.8V2H13.2V3.6H6.80005V2H5.20005V3.6H4.40005C3.51205 3.6 2.80805 4.32 2.80805 5.2L2.80805 16.4C2.80805 17.2837 3.51639 18 4.40005 18H15.6C16.48 18 17.2 17.28 17.2 16.4V5.2C17.2 4.32 16.48 3.6 15.6 3.6ZM15.6 16.4H4.40005V7.6H15.6V16.4Z"
        fill="currentColor"
      />
    </svg>
  )
}

function formatDate(date?: Date): string {
  if (!date || Number.isNaN(date.getTime())) return ''
  const dd = String(date.getDate()).padStart(2, '0')
  const mm = String(date.getMonth() + 1).padStart(2, '0')
  const yyyy = String(date.getFullYear()).padStart(4, '0')
  return `${dd}/${mm}/${yyyy}`
}

function startOfDay(date: Date): Date {
  return new Date(date.getFullYear(), date.getMonth(), date.getDate())
}

function parseDate(text: string, minDate?: Date, maxDate?: Date): Date | undefined {
  const match = /^(\d{2})\/(\d{2})\/(\d{4})$/.exec(text.trim())
  if (!match) return undefined
  const day = Number(match[1])
  const month = Number(match[2])
  const year = Number(match[3])
  const date = new Date(year, month - 1, day)
  if (date.getFullYear() !== year || date.getMonth() !== month - 1 || date.getDate() !== day) {
    return undefined
  }
  const normalized = startOfDay(date).getTime()
  if (minDate && normalized < startOfDay(minDate).getTime()) return undefined
  if (maxDate && normalized > startOfDay(maxDate).getTime()) return undefined
  return date
}

/**
 * Componente InputCalendar da Soul DS
 *
 * Campo de formulário composto para inserção e seleção de datas via calendário.
 * Reaproveita diretamente os componentes `Input` e `Calendario` da Soul DS.
 *
 * @example
 * <InputCalendar label="Data de nascimento" obrigatorio />
 * <InputCalendar label="Agendamento" value={data} onChange={setData} minDate={new Date()} />
 * <InputCalendar label="Data" state="ativo" />
 */
export const InputCalendar = React.forwardRef<HTMLInputElement, InputCalendarProps>(
  (
    {
      label,
      hasLabel = true,
      obrigatorio = false,
      hint = false,
      textoAuxiliar,
      error = false,
      placeholder = 'dd/mm/aaaa',
      value,
      defaultValue,
      onChange,
      minDate,
      maxDate,
      state: stateProp,
      defaultState = 'inativo',
      onStateChange,
      disabled = false,
      id,
      name,
      className = '',
    },
    ref
  ) => {
    const generatedId = useId()
    const inputId = id ?? generatedId
    const popoverId = `${inputId}-calendario`

    const containerRef = useRef<HTMLDivElement>(null)
    const triggerRef = useRef<HTMLButtonElement>(null)

    const [internalDate, setInternalDate] = useState<Date | undefined>(defaultValue)
    const selectedDate = value !== undefined ? value : internalDate

    const [inputText, setInputText] = useState<string>(() => formatDate(selectedDate))
    const [internalState, setInternalState] = useState<InputCalendarState>(defaultState)

    const currentState: InputCalendarState = disabled ? 'inativo' : (stateProp ?? internalState)
    const isOpen = currentState === 'ativo'

    useEffect(() => {
      if (value !== undefined) {
        setInputText(formatDate(value))
      }
    }, [value])

    const updateState = (next: InputCalendarState) => {
      if (disabled) return
      if (stateProp === undefined) {
        setInternalState(next)
      }
      onStateChange?.(next)
    }

    useEffect(() => {
      if (!isOpen) return

      const handlePointerDown = (event: MouseEvent) => {
        if (containerRef.current && !containerRef.current.contains(event.target as Node)) {
          updateState('inativo')
        }
      }

      const handleKeyDown = (event: KeyboardEvent) => {
        if (event.key === 'Escape') {
          event.preventDefault()
          updateState('inativo')
          triggerRef.current?.focus()
        }
      }

      document.addEventListener('mousedown', handlePointerDown)
      document.addEventListener('keydown', handleKeyDown)
      return () => {
        document.removeEventListener('mousedown', handlePointerDown)
        document.removeEventListener('keydown', handleKeyDown)
      }
    }, [isOpen, stateProp, disabled])

    const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
      const nextText = e.target.value
      setInputText(nextText)

      if (nextText.trim() === '') {
        if (value === undefined) setInternalDate(undefined)
        onChange?.(undefined)
        return
      }

      const parsed = parseDate(nextText, minDate, maxDate)
      if (parsed) {
        if (value === undefined) setInternalDate(parsed)
        onChange?.(parsed)
      }
    }

    const handleInputKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
      if (e.key === 'ArrowDown' && !isOpen) {
        e.preventDefault()
        updateState('ativo')
      }
    }

    const handleSelectDate = (date: Date) => {
      if (value === undefined) setInternalDate(date)
      setInputText(formatDate(date))
      onChange?.(date)
      updateState('inativo')
      triggerRef.current?.focus()
    }

    const rootClassName = [
      'input-calendar',
      `input-calendar--${currentState}`,
      !hasLabel ? 'input-calendar--sem-label' : '',
      error ? 'input-calendar--error' : '',
      disabled ? 'input-calendar--disabled' : '',
      className,
    ]
      .filter(Boolean)
      .join(' ')

    return (
      <div ref={containerRef} className={rootClassName} data-state={currentState}>
        <div className="input-calendar__control">
          <Input
            ref={ref}
            id={inputId}
            name={name}
            label={label}
            hasLabel={hasLabel}
            obrigatorio={obrigatorio}
            hint={hint}
            textoAuxiliar={textoAuxiliar}
            error={error}
            disabled={disabled}
            placeholder={placeholder}
            value={inputText}
            onChange={handleInputChange}
            onKeyDown={handleInputKeyDown}
            inputMode="numeric"
            autoComplete="off"
            className="input-calendar__input"
          />

          <button
            ref={triggerRef}
            type="button"
            className="input-calendar__trigger"
            disabled={disabled}
            aria-label={isOpen ? 'Fechar calendário' : 'Abrir calendário'}
            aria-expanded={isOpen}
            aria-haspopup="dialog"
            aria-controls={popoverId}
            onClick={() => updateState(isOpen ? 'inativo' : 'ativo')}
          >
            <CalendarioIcon />
          </button>
        </div>

        {isOpen && (
          <div id={popoverId} role="dialog" aria-label="Seletor de data" className="input-calendar__popover">
            <Calendario
              value={selectedDate}
              onChange={handleSelectDate}
              minDate={minDate}
              maxDate={maxDate}
              view="day"
            />
          </div>
        )}
      </div>
    )
  }
)

InputCalendar.displayName = 'InputCalendar'
