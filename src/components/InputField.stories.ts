import type { Meta, StoryObj } from '@storybook/vue3'
import { fn } from '@storybook/test'
import { expect, userEvent, within } from '@storybook/test'
import InputField from './InputField.vue'

const meta = {
    title: 'Components/InputField',
    component: InputField,
    tags: ['autodocs'],
    argTypes: {
        type: {
            control: 'select',
            options: ['text', 'email', 'password', 'number']
        },
        disabled: {
            control: 'boolean'           // ← トグルスイッチで切り替え
        },
    },
    args: {
        'onUpdate:modelValue': fn(),
        onBlur: fn(),
        onFocus: fn(),
    }
} satisfies Meta<typeof InputField>

export default meta
type Story = StoryObj<typeof meta>

// 基本形
export const Default: Story = {
    args: {
        label: 'ユーザー名',
        placeholder: 'ユーザー名を入力してください',
    }
}

// ヘルパーテキスト付き
export const WithHelperText: Story = {
    args: {
        label: 'メールアドレス',
        type: 'email',
        placeholder: 'example@email.com',
        helperText: '登録時に使用したメールアドレスを入力してください',
    }
}

// 必須項目
export const Required: Story = {
    args: {
        label: 'パスワード',
        type: 'password',
        placeholder: '8文字以上',
        required: true,
        helperText: '8文字以上の英数字を入力してください',
    }
}

// エラー状態
export const WithError: Story = {
    args: {
        label: 'メールアドレス',
        type: 'email',
        modelValue: 'invalid-email',
        error: true,
        errorMessage: '正しいメールアドレス形式で入力してください',
    }
}

// 無効状態
export const Disabled: Story = {
    args: {
        label: 'ユーザー名',
        modelValue: 'readonly-user',
        disabled: true,
        helperText: 'この項目は変更できません',
    }
}

// すべてのバリエーション
export const AllVariants: Story = {
    render: () => ({
        components: { InputField },
        template: `
      <div style="display: flex; flex-direction: column; gap: 2rem; padding: 2rem;">
        <section>
          <h3 style="margin-bottom: 1rem;">基本</h3>
          <InputField
            label="ユーザー名"
            placeholder="ユーザー名を入力"
          />
        </section>

        <section>
          <h3 style="margin-bottom: 1rem;">ヘルパーテキスト</h3>
          <InputField
            label="メールアドレス"
            type="email"
            placeholder="example@email.com"
            helper-text="登録時に使用したメールアドレスを入力してください"
          />
        </section>

        <section>
          <h3 style="margin-bottom: 1rem;">必須項目</h3>
          <InputField
            label="パスワード"
            type="password"
            :required="true"
            helper-text="8文字以上の英数字を入力してください"
          />
        </section>

        <section>
          <h3 style="margin-bottom: 1rem;">エラー状態</h3>
          <InputField
            label="メールアドレス"
            type="email"
            model-value="invalid-email"
            :error="true"
            error-message="正しいメールアドレス形式で入力してください"
          />
        </section>

        <section>
          <h3 style="margin-bottom: 1rem;">無効状態</h3>
          <InputField
            label="ユーザー名"
            model-value="readonly-user"
            :disabled="true"
            helper-text="この項目は変更できません"
          />
        </section>
      </div>
    `
    }),
    parameters: {
        layout: 'fullscreen'
    }
}

// Play関数: 入力テスト
export const InputTest: Story = {
    args: {
        label: 'テスト入力',
        placeholder: 'テキストを入力してください',
    },
    play: async ({ canvasElement, args }) => {
        const canvas = within(canvasElement)

        // 入力フィールドを探す
        const input = canvas.getByPlaceholderText('テキストを入力してください')

        // 入力前は空であることを確認
        await expect(input).toHaveValue('')

        // テキストを入力
        await userEvent.type(input, 'Hello Storybook!')

        // update:modelValueが呼ばれたことを確認
        await expect(args['onUpdate:modelValue']).toHaveBeenCalled()
    }
}

// Play関数: フォーカス/ブラーテスト
export const FocusBlurTest: Story = {
    args: {
        label: 'フォーカステスト',
        placeholder: 'クリックしてフォーカス',
    },
    play: async ({ canvasElement, args }) => {
        const canvas = within(canvasElement)
        const input = canvas.getByPlaceholderText('クリックしてフォーカス')

        // フォーカス
        await userEvent.click(input)
        await expect(args.onFocus).toHaveBeenCalled()

        // ブラー(フォーカスを外す)
        await userEvent.tab()
        await expect(args.onBlur).toHaveBeenCalled()
    }
}