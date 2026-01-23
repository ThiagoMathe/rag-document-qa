import { FastifyReply, FastifyRequest } from 'fastify'
import { AuthService } from '../services/auth.service'
import { loginSchema, registerSchema } from '../schemas/auth.schema'

export const register = async (
  request: FastifyRequest,
  reply: FastifyReply
) => {
  const body = registerSchema.parse(request.body)

  const user = await AuthService.register(body.email, body.password)

  const token = await reply.jwtSign({
    sub: user.id,
    email: user.email
  })

  return reply.code(201).send({
    accessToken: token
  })
}

export const login = async (
  request: FastifyRequest,
  reply: FastifyReply
) => {
  const body = loginSchema.parse(request.body)

  const user = await AuthService.login(body.email, body.password)

  const token = await reply.jwtSign({
    sub: user.id,
    email: user.email
  })

  return {
    accessToken: token
  }
}
