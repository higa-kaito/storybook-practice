import type { Meta, StoryObj } from '@storybook/vue3'
import { fn } from '@storybook/test'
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
    decorators: [
        () => ({
            template: '<div style="margin: 3em;"><story /></div>'
        })
    ],
} satisfies Meta<typeof MyButton>

export default meta
type Story = StoryObj<typeof meta>

// 全バリエーションを一度に表示
export const AllVariants: StoryObj = {
    render: () => ({
        components: { MyButton },
        template: `
      <div style="display: flex; gap: 1rem; flex-wrap: wrap;">
        <MyButton label="プライマリー" variant="primary" />
        <MyButton label="セカンダリー" variant="secondary" />
        <MyButton label="デンジャー" variant="danger" />
      </div>
    `
    })
}

export const AllCombinations: StoryObj = {
    render: () => ({
        components: { MyButton },
        template: `
      <div style="display: flex; flex-direction: column; gap: 2rem;">
        <div>
          <h3 style="margin-bottom: 1rem;">通常サイズ</h3>
          <div style="display: flex; gap: 1rem;">
            <MyButton label="Primary" variant="primary" />
            <MyButton label="Secondary" variant="secondary" />
            <MyButton label="Danger" variant="danger" />
          </div>
        </div>

        <div>
          <h3 style="margin-bottom: 1rem;">短いラベル</h3>
          <div style="display: flex; gap: 1rem;">
            <MyButton label="OK" variant="primary" />
            <MyButton label="No" variant="secondary" />
            <MyButton label="削除" variant="danger" />
          </div>
        </div>

        <div>
          <h3 style="margin-bottom: 1rem;">長いラベル</h3>
          <div style="display: flex; gap: 1rem;">
            <MyButton label="これは非常に長いボタンラベルです" variant="primary" />
            <MyButton label="もう一つの長いラベル例" variant="secondary" />
            <MyButton label="削除してもよろしいですか？" variant="danger" />
          </div>
        </div>
      </div>
    `
    }),
    parameters: {
        docs: {
            description: {
                story: 'すべてのバリエーションと様々なラベル長を一度に確認できます'
            }
        }
    }
}

export const Primary: Story = {
    args: {
        label: 'プライマリーボタン',
        variant: 'primary',
    },
    parameters: {
        layout: 'centered'  // 'centered' | 'fullscreen' | 'padded'
        ,
        backgrounds: {
            default: 'dark',
            values: [
                { name: 'light', value: '#ffffff' },
                { name: 'dark', value: '#333333' },
            ]
        }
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

export const OnDarkBackground: Story = {
    args: {
        label: '暗い背景のボタン',
        variant: 'primary',
    },
    parameters: {
        backgrounds: {
            default: 'dark',
        },
        viewport: {
            // defaultViewport: 'mobile1'  // ← iPhone サイズで表示
        }
    }
}

export const OnLightBackground: Story = {
    args: {
        label: '明るい背景のボタン',
        variant: 'secondary',
    },
    parameters: {
        backgrounds: {
            default: 'light',
        }
    }
}