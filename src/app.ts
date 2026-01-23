import Fastify from 'fastify'
import fastifyJwt from '@fastify/jwt'
import multipart from '@fastify/multipart'
import dotenv from 'dotenv'

import { authRoutes } from './routes/auth.routes'
import { userRoutes } from './routes/user.routes'

dotenv.config()

export const app = Fastify({ logger: true })

app.register(fastifyJwt, {
  secret: process.env.JWT_SECRET!,
  decoratorName: 'user'
})


app.register(multipart)

app.register(authRoutes, { prefix: '/api/v1/auth' })
app.register(userRoutes, { prefix: '/api/v1/users' })

app.get('/health', async () => {
  return { status: 'ok' }
})
