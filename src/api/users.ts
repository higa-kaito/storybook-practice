// 実際のAPIクライアント(本番環境用)
export interface User {
    id: number
    name: string
    email: string
    avatar: string
    bio: string
    posts: number
    followers: number
    following: number
}

export async function fetchUser(id: number): Promise<User> {
    // 本番環境ではここで実際のAPIを呼ぶ
    const response = await fetch(`https://api.example.com/users/${id}`)
    if (!response.ok) {
        throw new Error('Failed to fetch user')
    }
    return response.json()
}

export async function fetchUsers(): Promise<User[]> {
    const response = await fetch('https://api.example.com/users')
    if (!response.ok) {
        throw new Error('Failed to fetch users')
    }
    return response.json()
}