import type { Meta, StoryObj } from '@storybook/vue3'
import { createMemoryHistory, createRouter } from 'vue-router'
import UserDetail from './UserDetail.vue'

// ダミールート
const routes = [
    { path: '/users', component: { template: '<div>Users List</div>' } },
    { path: '/users/:id', component: UserDetail },
    { path: '/users/:id/edit', component: { template: '<div>Edit User</div>' } },
]

const meta = {
    title: 'Components/UserDetail',
    component: UserDetail,
    tags: ['autodocs'],
    parameters: {
        layout: 'padded',
    },
} satisfies Meta<typeof UserDetail>

export default meta

// ユーザーID: 123
export const User123: any = {
    decorators: [
        () => {
            const router = createRouter({
                history: createMemoryHistory('/users/123'),
                routes,
            })

            return {
                components: { UserDetail },
                template: '<UserDetail />',
                router,
            }
        },
    ],
}

// ユーザーID: 456
export const User456: any = {
    decorators: [
        () => {
            const router = createRouter({
                history: createMemoryHistory('/users/456'),
                routes,
            })

            return {
                components: { UserDetail },
                template: '<UserDetail />',
                router,
            }
        },
    ],
}

// Play関数: ボタンクリックのテスト
export const NavigationButtons: any = {
    decorators: [
        () => {
            const router = createRouter({
                history: createMemoryHistory('/users/999'),
                routes,
            })

            return {
                components: { UserDetail },
                template: '<UserDetail />',
                router,
            }
        },
    ],
    play: async ({ canvasElement }) => {
        const { within, userEvent, expect, waitFor } = await import('@storybook/test')
        const canvas = within(canvasElement)

        // 初期状態を確認
        await expect(canvas.getByText(/ユーザーID:/)).toBeInTheDocument()
        await expect(canvas.getByText(/999/)).toBeInTheDocument()

        // 「編集ページへ」ボタンをクリック
        const editButton = canvas.getByText('編集ページへ')
        await userEvent.click(editButton)

        // パスが変わったことを確認
        await waitFor(() => {
            expect(canvas.getByText(/\/users\/999\/edit/)).toBeInTheDocument()
        })
    }
}