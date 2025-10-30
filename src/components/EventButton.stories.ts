import type { Meta, StoryObj } from '@storybook/vue3'
import EventButton from './EventButton.vue'

const meta = {
  title: 'Components/EventButton',
  component: EventButton,
  tags: ['autodocs'],
  // argTypesを書かない!
//   argTypes: {onClick: { action: 'clicked' },},
} satisfies Meta<typeof EventButton>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {
  args: {
    label: 'イベントボタン'
  }
}