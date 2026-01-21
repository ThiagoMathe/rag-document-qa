import Fastify from 'fastify'
import jwt from '@fastify/jwt'
import multipart from '@fastify/multipart'
import dotenv from 'dotenv'
import { authRoutes } from './routes/auth.routes'

dotenv.config()

export const app = Fastify({ logger: true })

app.register(jwt, {
  secret: process.env.JWT_SECRET || 'supersecret'
})

app.register(multipart)
app.register(authRoutes, { prefix: '/api/v1' })

app.get('/health', async () => {
  return { status: 'ok' }
})
