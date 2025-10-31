import { http, HttpResponse, delay } from 'msw'
import type { User } from '../../src/api/users'

// モックデータ
const mockUsers: User[] = [
    {
        id: 1,
        name: '山田太郎',
        email: 'yamada@example.com',
        avatar: 'https://i.pravatar.cc/300?img=1',
        bio: 'Web開発が好きなエンジニアです。',
        posts: 42,
        followers: 1234,
        following: 567,
    },
    {
        id: 2,
        name: '佐藤花子',
        email: 'sato@example.com',
        avatar: 'https://i.pravatar.cc/300?img=5',
        bio: 'デザイナー兼フロントエンドエンジニア。',
        posts: 128,
        followers: 3456,
        following: 890,
    },
    {
        id: 3,
        name: '鈴木一郎',
        email: 'suzuki@example.com',
        avatar: 'https://i.pravatar.cc/300?img=7',
        bio: 'バックエンドとインフラが専門です。',
        posts: 89,
        followers: 2345,
        following: 432,
    },
]

// APIハンドラー
export const handlers = [
    // GET /users/:id
    http.get('https://api.example.com/users/:id', async ({ params }) => {
        await delay(500) // ネットワーク遅延をシミュレート

        const { id } = params
        const user = mockUsers.find(u => u.id === Number(id))

        if (!user) {
            return new HttpResponse(null, { status: 404 })
        }

        return HttpResponse.json(user)
    }),

    // GET /users
    http.get('https://api.example.com/users', async () => {
        await delay(800) // ネットワーク遅延をシミュレート
        return HttpResponse.json(mockUsers)
    }),

    // POST /users (新規作成)
    http.post('https://api.example.com/users', async ({ request }) => {
        await delay(1000)

        const newUser = await request.json() as Partial<User>
        const user: User = {
            id: mockUsers.length + 1,
            name: newUser.name || 'New User',
            email: newUser.email || 'new@example.com',
            avatar: `https://i.pravatar.cc/300?img=${mockUsers.length + 1}`,
            bio: newUser.bio || '',
            posts: 0,
            followers: 0,
            following: 0,
        }

        mockUsers.push(user)
        return HttpResponse.json(user, { status: 201 })
    }),
]