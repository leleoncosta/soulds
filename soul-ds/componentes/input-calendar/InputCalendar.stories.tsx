import { useState } from 'react'
import type { Meta, StoryObj } from '@storybook/react'
import { InputCalendar } from './InputCalendar'

const meta = {
  title: 'Componentes/InputCalendar',
  component: InputCalendar,
  parameters: {
    layout: 'centered',
    docs: {
      description: {
        component:
          'Campo de formulário composto para inserção e seleção de datas via calendário. Reaproveita `Input` e `Calendario` da Soul DS.',
      },
    },
  },
  tags: ['autodocs'],
  argTypes: {
    label: { control: 'text', description: 'Rótulo do campo' },
    hasLabel: { control: 'boolean', description: 'Exibe o rótulo visivelmente' },
    obrigatorio: { control: 'boolean', description: 'Marca o campo como obrigatório' },
    hint: { control: 'boolean', description: 'Exibe texto auxiliar' },
    textoAuxiliar: { control: 'text', description: 'Texto auxiliar abaixo do campo' },
    error: { control: 'boolean', description: 'Estado de validação com erro' },
    state: {
      control: 'select',
      options: ['inativo', 'ativo'],
      description: 'Estado de abertura do calendário (controlado)',
    },
    disabled: { control: 'boolean', description: 'Desabilita o campo e o seletor' },
    placeholder: { control: 'text', description: 'Texto de sugestão quando vazio' },
  },
} satisfies Meta<typeof InputCalendar>

export default meta
type Story = StoryObj<typeof meta>

/* ───────────────────────────────────────────────────────────────────────────
   ESTADOS (alinhados ao Figma: inativo / ativo)
   ─────────────────────────────────────────────────────────────────────────── */

export const Inativo: Story = {
  args: {
    label: 'Data de atendimento',
    placeholder: 'dd/mm/aaaa',
    defaultState: 'inativo',
  },
}

export const Ativo: Story = {
  args: {
    label: 'Data de atendimento',
    placeholder: 'dd/mm/aaaa',
    state: 'ativo',
    defaultValue: new Date(2026, 3, 15),
  },
  decorators: [
    (Story) => (
      <div style={{ minHeight: '340px' }}>
        <Story />
      </div>
    ),
  ],
}

export const ObrigatorioComHint: Story = {
  name: 'Obrigatório com texto auxiliar',
  args: {
    label: 'Data de nascimento',
    obrigatorio: true,
    hint: true,
    textoAuxiliar: 'Formato dd/mm/aaaa',
  },
}

export const Erro: Story = {
  args: {
    label: 'Data de retorno',
    obrigatorio: true,
    error: true,
    hint: true,
    textoAuxiliar: 'Informe uma data válida',
  },
}

export const Desabilitado: Story = {
  args: {
    label: 'Data de admissão',
    defaultValue: new Date(2026, 3, 15),
    disabled: true,
  },
}

/* ───────────────────────────────────────────────────────────────────────────
   INTERATIVO (controlado)
   ─────────────────────────────────────────────────────────────────────────── */

export const Interativo: Story = {
  args: { label: 'Data da consulta' },
  decorators: [
    (Story) => (
      <div style={{ minHeight: '340px' }}>
        <Story />
      </div>
    ),
  ],
  render: () => {
    function Exemplo() {
      const [data, setData] = useState<Date | undefined>(new Date(2026, 3, 15))
      return (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
          <InputCalendar
            label="Data da consulta"
            obrigatorio
            value={data}
            onChange={setData}
            hint
            textoAuxiliar={
              data
                ? `Selecionado: ${data.toLocaleDateString('pt-BR')}`
                : 'Selecione ou digite uma data (dd/mm/aaaa)'
            }
          />
        </div>
      )
    }
    return <Exemplo />
  },
}
