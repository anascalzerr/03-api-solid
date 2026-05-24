import { expect, describe, it, beforeEach } from 'vitest'
import { InMemoryGymsRepository } from '@/repositories/in-memory/in-memory-gyms-repository.js'
import { FetchNearbyGymUseCase } from './fetch-nearby-gyms.js'

let gymsRepository: InMemoryGymsRepository
let sut: FetchNearbyGymUseCase

describe('Fetch Nearby Gyms Use Case', () => {
    beforeEach(async () => {
        gymsRepository = new InMemoryGymsRepository()
        sut = new FetchNearbyGymUseCase(gymsRepository)
    })

    it('deve conseguir pesquisar por academias perto', async () => {
        await gymsRepository.create({
            title: 'Academia Perto',
            description: null,
            phone: null,
            latitude: -20.3292672,
            longitude: -40.2849792,
        })

        await gymsRepository.create({
            title: 'Academia Longe',
            description: null,
            phone: null,
            latitude: -20.6740026,
            longitude: -40.5007271,
        })

        const { gyms } = await sut.execute({
            userLatitude: -20.3292672,
            userLongitude: -40.2849792,
        })

        expect(gyms).toHaveLength(1)
        expect(gyms).toEqual([
            expect.objectContaining({ title: 'Academia Perto' }),
        ])
    })

})

// -20.6740026,-40.5007271