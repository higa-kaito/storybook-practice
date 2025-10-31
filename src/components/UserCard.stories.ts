import type { Meta, StoryObj } from '@storybook/vue3'
import UserCard, { type User } from './UserCard.vue'
import type { Loader } from '@storybook/vue3'

const meta = {
    title: 'Components/UserCard',
    component: UserCard,
    tags: ['autodocs'],
    parameters: {
        layout: 'centered',
    },
} satisfies Meta<typeof UserCard>

export default meta
type Story = StoryObj<typeof meta>

// 通常の方法: argsで直接データを渡す
export const Default: Story = {
    args: {
        user: {
            id: 1,
            name: '山田太郎',
            email: 'yamada@example.com',
            avatar: 'https://i.pravatar.cc/300?img=1',
            bio: 'Web開発が好きなエンジニアです。Vue.jsとStorybookを使っています。',
            posts: 42,
            followers: 1234,
            following: 567,
        }
    }
}

// Loaders を使う方法: 非同期でデータを取得
export const LoadedFromAPI = {
    loaders: [
        async () => {
            const user: User = await new Promise((resolve) => {
                setTimeout(() => {
                    resolve({
                        id: 2,
                        name: '佐藤花子',
                        email: 'sato@example.com',
                        avatar: 'https://i.pravatar.cc/300?img=5',
                        bio: 'デザインとフロントエンド開発をしています。',
                        posts: 128,
                        followers: 3456,
                        following: 890,
                    })
                }, 500)
            })

            return { user }
        }
    ] as Loader<typeof meta>[],  // ← 型を明示
    render: (args: any, context: any) => ({
        components: { UserCard },
        setup() {
            return { user: context.loaded.user }
        },
        template: '<UserCard :user="user" />'
    })
} satisfies Story

export const MultipleUsers = {
    loaders: [
        async () => {
            const users: User[] = await new Promise((resolve) => {
                setTimeout(() => {
                    resolve([
                        {
                            id: 1,
                            name: '田中一郎',
                            email: 'tanaka@example.com',
                            avatar: 'https://i.pravatar.cc/300?img=3',
                            bio: 'バックエンドエンジニア',
                            posts: 89,
                            followers: 2345,
                            following: 432,
                        },
                        {
                            id: 2,
                            name: '鈴木二郎',
                            email: 'suzuki@example.com',
                            avatar: 'https://i.pravatar.cc/300?img=7',
                            bio: 'フルスタックエンジニア',
                            posts: 156,
                            followers: 4567,
                            following: 789,
                        },
                    ])
                }, 800)
            })

            return { users }
        }
    ] as Loader<typeof meta>[],  // ← 型を明示
    render: (args: any, context: any) => ({
        components: { UserCard },
        setup() {
            return { users: context.loaded.users }
        },
        template: `
      <div style="display: flex; flex-direction: column; gap: 1.5rem;">
        <UserCard v-for="user in users" :key="user.id" :user="user" />
      </div>
    `
    }),
    parameters: {
        layout: 'padded'
    }
} satisfies Story



// ```

// ---

// ## Loadersの仕組み

// ### 図解
// ```
// Storyを表示する前
//     ↓
// loaders が実行される
//     ↓
// 非同期でデータ取得(APIコールなど)
//     ↓
// データが loaded に格納される
//     ↓
// render 関数が loaded を受け取る
//     ↓
// コンポーネントにデータを渡して表示