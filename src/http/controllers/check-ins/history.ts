import { type FastifyRequest, type FastifyReply} from 'fastify'
import z from "zod"
import { makeFetchUserCheckInsHistoryUseCase } from '@/services/factories/fazer-caso-de-uso-historico-checkins-user.js'

export async function history(request: FastifyRequest, reply: FastifyReply) {
    const checkInHistoryQuerySchema = z.object({
        page: z.coerce.number().min(1).default(1),
    })

    const { page } = checkInHistoryQuerySchema.parse(request.query)

    const fetchUserCheckInsHistoryUseCase = makeFetchUserCheckInsHistoryUseCase()
    
    const { checkIns } = await fetchUserCheckInsHistoryUseCase.execute({
        userId: request.user.sub,
        page,
    })

    return reply.status(200).send({
        checkIns,
    })
}