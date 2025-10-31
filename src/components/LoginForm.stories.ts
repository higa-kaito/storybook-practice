import type { Meta, StoryObj } from '@storybook/vue3'
import { fn } from '@storybook/test'
import { expect, userEvent, within, waitFor } from '@storybook/test'
import LoginForm from './LoginForm.vue'

const meta = {
    title: 'Components/LoginForm',
    component: LoginForm,
    tags: ['autodocs'],
    parameters: {
        layout: 'centered',
    },
    args: {
        onSubmit: fn(),
    }
} satisfies Meta<typeof LoginForm>

export default meta
type Story = StoryObj<typeof meta>

// 基本形
export const Default: Story = {}

// 背景付きで見やすく
export const OnBackground: Story = {
    parameters: {
        backgrounds: {
            default: 'gray'
        }
    },
    decorators: [
        () => ({
            template: '<div style="padding: 3rem;"><story /></div>'
        })
    ]
}

// Play関数: 正常なログイン
export const SuccessfulLogin: Story = {
    play: async ({ canvasElement, args }) => {
        const canvas = within(canvasElement)

        // メールアドレス入力
        const emailInput = canvas.getByPlaceholderText('example@email.com')
        await userEvent.type(emailInput, 'user@example.com')

        // パスワード入力
        const passwordInput = canvas.getByPlaceholderText('8文字以上')
        await userEvent.type(passwordInput, 'password123')

        // チェックボックスをチェック
        const checkbox = canvas.getByLabelText('ログイン状態を保持する')
        await userEvent.click(checkbox)

        // 送信ボタンをクリック
        const submitButton = canvas.getByRole('button', { name: /ログイン/ })
        await userEvent.click(submitButton)

        // onSubmitが呼ばれるまで待つ
        await waitFor(() => {
            expect(args.onSubmit).toHaveBeenCalledWith({
                email: 'user@example.com',
                password: 'password123',
                rememberMe: true
            })
        })
    }
}

// Play関数: メールアドレスのバリデーションエラー
export const InvalidEmail: Story = {
    play: async ({ canvasElement }) => {
        const canvas = within(canvasElement)

        // 不正なメールアドレスを入力
        const emailInput = canvas.getByPlaceholderText('example@email.com')
        await userEvent.type(emailInput, 'invalid-email')

        // フォーカスを外す(バリデーション発火)
        await userEvent.tab()

        // エラーメッセージが表示されることを確認
        await waitFor(() => {
            expect(canvas.getByText('正しいメールアドレス形式で入力してください')).toBeInTheDocument()
        })
    }
}

// Play関数: パスワードのバリデーションエラー
export const ShortPassword: Story = {
    play: async ({ canvasElement }) => {
        const canvas = within(canvasElement)

        // 有効なメールアドレスを入力
        const emailInput = canvas.getByPlaceholderText('example@email.com')
        await userEvent.type(emailInput, 'user@example.com')
        await userEvent.tab()

        // 短いパスワードを入力
        const passwordInput = canvas.getByPlaceholderText('8文字以上')
        await userEvent.type(passwordInput, 'short')

        // フォーカスを外す(バリデーション発火)
        await userEvent.tab()

        // エラーメッセージが表示されることを確認
        await waitFor(() => {
            expect(canvas.getByText('パスワードは8文字以上で入力してください')).toBeInTheDocument()
        })
    }
}

// Play関数: 空フィールドでの送信
export const EmptySubmit: Story = {
    play: async ({ canvasElement }) => {
        const canvas = within(canvasElement)

        // 何も入力せずに送信ボタンをクリック
        const submitButton = canvas.getByRole('button', { name: /ログイン/ })
        await userEvent.click(submitButton)

        // waitForを使って、エラーメッセージが表示されるまで待つ
        await waitFor(async () => {
            const emailError = await canvas.findByText('メールアドレスは必須です')
            const passwordError = await canvas.findByText('パスワードは必須です')

            expect(emailError).toBeInTheDocument()
            expect(passwordError).toBeInTheDocument()
        }, { timeout: 3000 })  // 最大3秒待つ
    }
}

// デザインレビュー用: すべてのバリエーション
export const AllStates: Story = {
    render: () => ({
        components: { LoginForm },
        template: `
      <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(400px, 1fr)); gap: 2rem; padding: 2rem; background: #f3f4f6;">
        <div>
          <h3 style="margin-bottom: 1rem; text-align: center;">通常状態</h3>
          <LoginForm />
        </div>
      </div>
    `
    }),
    parameters: {
        layout: 'fullscreen'
    }
}