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
        // Actionsの設定を追加
        onClick: {
            action: 'clicked'  // ← この行を追加
        }
    },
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
}