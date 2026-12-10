import type { Meta, StoryObj } from '@storybook/react-vite';
import { fn } from 'storybook/test';
import { TareaItem } from './TareaItem';

const meta = {
  title: 'Tareas/TareaItem',
  component: TareaItem,
} satisfies Meta<typeof TareaItem>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Pendiente: Story = {
  args: {
    titulo: 'Repasar TypeScript',
    estado: 'PENDIENTE',
    onCompletar: fn(),
    onEliminar: fn(),
  },
};