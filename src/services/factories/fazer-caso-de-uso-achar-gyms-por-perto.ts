import { PrismaGymsRepository } from "@/repositories/prisma/prisma-gyms-repository.js"
import { FetchNearbyGymUseCase } from "../fetch-nearby-gyms.js"

export function makeFetchNearbyGymsUseCase() {
    const gymsRepository = new PrismaGymsRepository()
    const useCase = new FetchNearbyGymUseCase(gymsRepository)

    return useCase
}