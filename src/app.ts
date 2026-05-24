import fastify from "fastify"
import fastifyCookie from '@fastify/cookie'
import { ZodError } from "zod"
import { env } from "./env/index.js"
import fastifyJwt from "@fastify/jwt"
import { usersRoutes } from "./http/controllers/users/routes.js"
import { gymRoutes } from "./http/controllers/gyms/routes.js"
import { checkInsRoutes } from "./http/controllers/check-ins/routes.js"

export const app = fastify()

app.register(fastifyJwt, {
    secret: 'env.JWT_SECRET',
    cookie: {
        cookieName: 'refreshToken',
        signed: false,
    },
    sign: {
        expiresIn: '10m',
    }
})

app.register(fastifyCookie)
app.register(usersRoutes)
app.register(gymRoutes)
app.register(checkInsRoutes)

app.setErrorHandler((error, request, reply) => {
    if(error instanceof ZodError) {
        return reply
        .status(400)
        .send({ message: 'Erro de validacao.', issues: error.format() })
    } else {
        
    }

    if (env.NODE_ENV != 'production') {
        console.error(error)
    }

    return reply.status(500).send({ message: 'Internal server error.' })
})