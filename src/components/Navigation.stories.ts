import type { Meta, StoryObj } from '@storybook/vue3'
import { useRouter } from 'vue-router'
import Navigation from './Navigation.vue'

const meta = {
    title: 'Components/Navigation',
    component: Navigation,
    tags: ['autodocs'],
    parameters: {
        layout: 'fullscreen',
    },
} satisfies Meta<typeof Navigation>

export default meta
type Story = StoryObj<typeof meta>

// ホームページ (/)
export const Home: Story = {
    render: () => ({
        components: { Navigation },
        setup() {
            const router = useRouter()
            // Storyが表示されたら指定のパスに移動
            router.push('/')
            return {}
        },
        template: '<Navigation />'
    })
}

// 会社概要ページ (/about)
export const About: Story = {
    render: () => ({
        components: { Navigation },
        setup() {
            const router = useRouter()
            router.push('/about')
            return {}
        },
        template: '<Navigation />'
    })
}

// ユーザー一覧ページ (/users)
export const Users: Story = {
    render: () => ({
        components: { Navigation },
        setup() {
            const router = useRouter()
            router.push('/users')
            return {}
        },
        template: '<Navigation />'
    })
}

// お問い合わせページ (/contact)
export const Contact: Story = {
    render: () => ({
        components: { Navigation },
        setup() {
            const router = useRouter()
            router.push('/contact')
            return {}
        },
        template: '<Navigation />'
    })
}

// Play関数: ナビゲーションのテスト
export const NavigationTest: any = {
    render: () => ({
        components: { Navigation },
        setup() {
            const router = useRouter()
            router.push('/')
            return {}
        },
        template: '<Navigation />'
    }),
    play: async ({ canvasElement }) => {
        const { within, userEvent, waitFor } = await import('@storybook/test')
        const canvas = within(canvasElement)

        // 「会社概要」リンクをクリック
        const aboutLink = canvas.getByText('会社概要')
        await userEvent.click(aboutLink)

        // アクティブクラスが付くまで待つ
        await waitFor(() => aboutLink.classList.contains('active'), {
            timeout: 2000
        })
    }
}