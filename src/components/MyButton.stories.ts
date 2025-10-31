import type { Meta, StoryObj } from '@storybook/vue3'
import { fn } from '@storybook/test'
import { expect, userEvent, within } from '@storybook/test'
import MyButton from './MyButton.vue'

const meta = {
    title: 'Components/MyButton',
    component: MyButton,
    tags: ['autodocs'],
    args: {
        onClick: fn()  // ← 全Storyで共通のAction
    },
    argTypes: {
        variant: {
            control: 'select',
            options: ['primary', 'secondary', 'danger']
        },
    },
    parameters: {
        layout: 'centered',
    },
    decorators: [
        () => ({
            template: '<div style="margin: 3em;"><story /></div>'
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
}

// Play関数を使ったStory
export const WithPlayFunction: Story = {
    args: {
        label: '自動クリックテスト',
        variant: 'primary',
    },
    play: async ({ canvasElement, args }) => {
        const canvas = within(canvasElement)

        // ボタンを探す
        const button = canvas.getByRole('button', { name: '自動クリックテスト' })

        // クリック
        await userEvent.click(button)

        // 検証
        await expect(args.onClick).toHaveBeenCalledTimes(1)
    }
}

export const DetailedPlayFunction: Story = {
    args: {
        label: '詳細テスト',
        variant: 'primary',
    },
    play: async ({ canvasElement, args }) => {
        const canvas = within(canvasElement)

        // ステップ1: ボタンを探す
        const button = canvas.getByRole('button', { name: '詳細テスト' })

        // ステップ2: ボタンが存在することを確認
        await expect(button).toBeInTheDocument()

        // ステップ3: 初期状態でonClickが呼ばれていないことを確認
        await expect(args.onClick).not.toHaveBeenCalled()

        // ステップ4: ボタンをクリック
        await userEvent.click(button)

        // ステップ5: onClickが1回呼ばれたことを確認
        await expect(args.onClick).toHaveBeenCalledTimes(1)

        // ステップ6: もう一度クリック
        await userEvent.click(button)

        // ステップ7: onClickが合計2回呼ばれたことを確認
        await expect(args.onClick).toHaveBeenCalledTimes(2)
    }
}

// export const FailingTest: Story = {
//     args: {
//         label: '失敗するテスト',
//         variant: 'danger',
//     },
//     play: async ({ canvasElement, args }) => {
//         const canvas = within(canvasElement)

//         const button = canvas.getByRole('button', { name: '失敗するテスト' })

//         await userEvent.click(button)

//         // わざと間違った検証(3回呼ばれたはず、と主張)
//         await expect(args.onClick).toHaveBeenCalledTimes(3)
//     }
// }