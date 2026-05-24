import { PrismaGymsRepository } from "@/repositories/prisma/prisma-gyms-repository.js"
import { GetUserMetricsUseCase } from "../get-user-metrics.js"
import { PrismaCheckInsRepository } from "@/repositories/prisma/prisma-check-ins-reposityory.js"
import { CheckInUseCase } from "../checkin.js"

export function makeCheckInUseCase() {
    const checkInsRepository = new PrismaCheckInsRepository()
    const gymsRepository = new PrismaGymsRepository()

    const useCase = new CheckInUseCase(checkInsRepository, gymsRepository)

    return useCase
}