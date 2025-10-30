import type { Meta, StoryObj } from '@storybook/vue3'
import MyButton from './MyButton.vue'

const meta = {
    title: 'Components/MyButton',
    component: MyButton,
    tags: ['autodocs'],
    argTypes: {
        variant: {
            control: 'select',
            options: ['primary', 'secondary', 'danger']
        },
        onClick: {
            action: 'clicked'
        },
        onHover: {  // ← hover イベント = onHover
            action: 'hovergreen'
        }
    },
    // Decoratorを追加
    decorators: [
        () => ({
            template: `
      <div style="
        padding: 3em;
        background-color: #f0f0f0;
        border-radius: 8px;
      ">
        <story />
      </div>
    `
        })
    ],
} satisfies Meta<typeof MyButton>

export default meta
type Story = StoryObj<typeof meta>

export const Primary: Story = {
    args: {
        label: 'プライマリーボタン',
        variant: 'primary',
    },
}

export const Secondary: Story = {
    args: {
        label: 'セカンダリーボタン',
        variant: 'secondary',
    },
}

export const Danger: Story = {
    args: {
        label: '削除',
        variant: 'danger',
    },
    // このStoryだけに適用
    decorators: [
        () => ({
            template: `
        <div style="
          padding: 2em;
          background-color: #ffe6e6;
          border: 2px solid #ff0000;
        ">
          <p style="margin-bottom: 1em; color: #cc0000;">
            ⚠️ 危険な操作です
          </p>
          <story />
        </div>
      `
        })
    ],
}