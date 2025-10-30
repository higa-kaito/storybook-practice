import type { Meta, StoryObj } from '@storybook/vue3'
import ColorBox from './ColorBox.vue'

const meta = {
  title: 'Components/ColorBox',
  component: ColorBox,
  tags: ['autodocs'],
} satisfies Meta<typeof ColorBox>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {
  args: {
    backgroundColor: '#3b82f6',
    textColor: '#ffffff',
    text: 'Hello Storybook!'
  }
}