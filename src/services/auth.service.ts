import bcrypt from 'bcryptjs'

type User = {
  id: string
  email: string
  passwordHash: string
}

const users: User[] = []

export const AuthService = {
  async register(email: string, password: string) {
    const exists = users.find(u => u.email === email)
    if (exists) {
      throw new Error('User already exists')
    }

    const passwordHash = await bcrypt.hash(password, 10)

    const user: User = {
      id: crypto.randomUUID(),
      email,
      passwordHash
    }

    users.push(user)
    return user
  },

  async login(email: string, password: string) {
    const user = users.find(u => u.email === email)
    if (!user) {
      throw new Error('Invalid credentials')
    }

    const match = await bcrypt.compare(password, user.passwordHash)
    if (!match) {
      throw new Error('Invalid credentials')
    }

    return user
  }
}
