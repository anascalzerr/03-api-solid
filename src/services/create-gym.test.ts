import { expect, describe, it, beforeEach } from 'vitest'
import { CreateGymUseCase } from './create-gym.js'
import { InMemoryGymsRepository } from '@/repositories/in-memory/in-memory-gyms-repository.js'

let gymsRepository: InMemoryGymsRepository
let sut: CreateGymUseCase

describe('Create Gym Use Case', () => {
    beforeEach(() => {
        gymsRepository = new InMemoryGymsRepository()
        sut = new CreateGymUseCase(gymsRepository)
    })

    it('o usuario deve conseguir criar academia', async () => {
        const { gym } = await sut.execute({
            title: 'Academia da Esquina',
            description: null,
            phone: null,
            latitude: -20.3292672,
            longitude: -40.2849792,
        })

        expect(gym.id).toEqual(expect.any(String))
    })

})