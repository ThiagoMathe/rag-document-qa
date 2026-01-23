import { FastifyInstance } from 'fastify'
import { authMiddleware } from '../middlewares/auth.middleware'

export async function userRoutes(app: FastifyInstance) {
  app.get(
  '/me',
  { preHandler: authMiddleware },
  async (request) => {
    const user = request.user as {
      sub: string
      email: string
    }

    return {
      userId: user.sub,
      email: user.email
    }
  }
)
}
