import { type FastifyRequest, type FastifyReply} from 'fastify'
import { makeGetUserMetricsUseCase } from '@/services/factories/fazer-caso-de-uso-metricas-do-user.js'

export async function metrics(request: FastifyRequest, reply: FastifyReply) {
    const getUserMetricsUseCase = makeGetUserMetricsUseCase()
    
    const { checkInsCount } = await getUserMetricsUseCase.execute({
        userId: request.user.sub,
    })

    return reply.status(200).send({
        checkInsCount,
    })
}