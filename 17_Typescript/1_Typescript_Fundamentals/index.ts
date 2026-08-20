type UserRole = 'guest' | 'memeber' | 'admin'

let user:UserRole = 'admin'

type User = {
    username: string
    role: 'guest' | 'memeber' | 'admin'
}

let user1: User = {
    username: 'helo',
    role: 'guest'
}