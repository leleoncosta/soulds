import type { Meta, StoryObj } from '@storybook/react'
import { Celulas } from './Celulas'
import { Chips } from '../chips/Chips'

const meta = {
  title: 'Componentes/Celulas',
  component: Celulas,
  parameters: {
    layout: 'centered',
    docs: {
      description: {
        component:
          'Célula reutilizável para composição de tabelas e grids de dados. `variant="header"` renderiza `<th scope="col">`; demais variantes renderizam `<td>`.',
      },
    },
  },
  tags: ['autodocs'],
  argTypes: {
    variant: {
      control: 'select',
      options: ['header', 'default', 'check', 'slot', 'icons'],
      description: 'Variante visual e semântica da célula',
    },
    label: { control: 'text', description: 'Texto da célula' },
    iconEsquerda: { control: 'boolean', description: 'Exibe ícone à esquerda' },
    iconDireita: { control: 'boolean', description: 'Exibe ícone à direita' },
    checked: { control: 'boolean', description: 'Estado marcado em variant="check"' },
    disabled: { control: 'boolean', description: 'Desabilita checkbox em variant="check"' },
  },
  decorators: [
    (Story) => (
      <table style={{ borderCollapse: 'collapse' }}>
        <tbody>
          <tr>
            <Story />
          </tr>
        </tbody>
      </table>
    ),
  ],
} satisfies Meta<typeof Celulas>

export default meta
type Story = StoryObj<typeof meta>

/* ───────────────────────────────────────────────────────────────────────────
   VARIANTES
   ─────────────────────────────────────────────────────────────────────────── */

export const Header: Story = {
  args: { variant: 'header', label: 'Paciente', iconDireita: true },
}

export const Default: Story = {
  args: { variant: 'default', label: 'Maria Silva' },
}

export const DefaultComIconeEsquerda: Story = {
  name: 'Default com ícone à esquerda',
  args: { variant: 'default', label: 'Maria Silva', iconEsquerda: true },
}

export const DefaultComIconeDireita: Story = {
  name: 'Default com ícone à direita',
  args: { variant: 'default', label: 'Maria Silva', iconDireita: true },
}

export const CheckVariant: Story = {
  name: 'Check',
  args: { variant: 'check', label: 'Selecionar linha' },
}

export const SlotVariant: Story = {
  name: 'Slot (com Chips)',
  args: { variant: 'slot' },
  render: (args) => (
    <Celulas {...args}>
      <Chips variant="success" texto="Ativo" />
    </Celulas>
  ),
}

export const IconsVariant: Story = {
  name: 'Icons',
  args: { variant: 'icons' },
}

/* ───────────────────────────────────────────────────────────────────────────
   COMPOSIÇÃO DE TABELA
   ─────────────────────────────────────────────────────────────────────────── */

export const TabelaCompleta: Story = {
  decorators: [(Story) => <Story />],
  render: () => (
    <table style={{ borderCollapse: 'collapse', minWidth: '520px' }} aria-label="Lista de pacientes">
      <thead>
        <tr>
          <Celulas variant="check" label="Selecionar todos os pacientes" />
          <Celulas variant="header" label="Paciente" iconDireita />
          <Celulas variant="header" label="Status" />
          <Celulas variant="header" label="Ações" />
        </tr>
      </thead>
      <tbody>
        <tr>
          <Celulas variant="check" label="Selecionar Maria Silva" defaultChecked />
          <Celulas variant="default" label="Maria Silva" />
          <Celulas variant="slot">
            <Chips variant="success" texto="Internado" />
          </Celulas>
          <Celulas variant="icons">
            <button type="button" className="celula__icon-btn" aria-label="Visualizar Maria Silva">
              <svg viewBox="0 0 20 20" fill="none" aria-hidden="true" focusable="false">
                <path
                  d="M10 4.54541C6.36364 4.54541 3.25818 6.80723 2 9.99996C3.25818 13.1927 6.36364 15.4545 10 15.4545C13.6364 15.4545 16.7418 13.1927 18 9.99996C16.7418 6.80723 13.6364 4.54541 10 4.54541ZM10 13.6363C7.99273 13.6363 6.36364 12.0072 6.36364 9.99996C6.36364 7.99268 7.99273 6.36359 10 6.36359C12.0073 6.36359 13.6364 7.99268 13.6364 9.99996C13.6364 12.0072 12.0073 13.6363 10 13.6363ZM10 7.81814C8.79273 7.81814 7.81818 8.79268 7.81818 9.99996C7.81818 11.2072 8.79273 12.1818 10 12.1818C11.2073 12.1818 12.1818 11.2072 12.1818 9.99996C12.1818 8.79268 11.2073 7.81814 10 7.81814Z"
                  fill="currentColor"
                />
              </svg>
            </button>
            <button type="button" className="celula__icon-btn" aria-label="Editar Maria Silva">
              <svg viewBox="0 0 20 20" fill="none" aria-hidden="true" focusable="false">
                <path
                  d="M2 14.7111V18H5.37778L15.1556 8.13333L11.7778 4.75556L2 14.7111ZM17.7333 5.55556C18.0889 5.2 18.0889 4.66667 17.7333 4.31111L15.6889 2.26667C15.3333 1.91111 14.8 1.91111 14.4444 2.26667L12.8444 3.86667L16.2222 7.24444C16.1333 7.24444 17.7333 5.55556 17.7333 5.55556Z"
                  fill="currentColor"
                />
              </svg>
            </button>
          </Celulas>
        </tr>
        <tr>
          <Celulas variant="check" label="Selecionar João Santos" />
          <Celulas variant="default" label="João Santos" />
          <Celulas variant="slot">
            <Chips variant="warning" texto="Observação" />
          </Celulas>
          <Celulas variant="icons" />
        </tr>
      </tbody>
    </table>
  ),
}
