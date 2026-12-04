import type { Meta, StoryObj } from '@storybook/react'
import { CellSlot } from './CellSlot'
import { Chips } from '../chips/Chips'

const meta = {
  title: 'Componentes/CellSlot',
  component: CellSlot,
  parameters: {
    layout: 'centered',
    docs: {
      description: {
        component:
          'Contêiner de slot genérico usado internamente pelo componente `celulas` (`variant="slot"`). Átomo de composição interna — não use isoladamente fora de tabelas/células.',
      },
    },
  },
  tags: ['autodocs'],
} satisfies Meta<typeof CellSlot>

export default meta
type Story = StoryObj<typeof meta>

export const ComChip: Story = {
  render: () => (
    <CellSlot>
      <Chips variant="success" texto="Ativo" />
    </CellSlot>
  ),
}

export const MultiplosChips: Story = {
  render: () => (
    <CellSlot>
      <Chips variant="info" texto="UTI" />
      <Chips variant="warning" texto="Isolamento" />
    </CellSlot>
  ),
}
