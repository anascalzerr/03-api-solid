import { expect, describe, it, beforeEach, afterEach, vi } from 'vitest'
import { InMemoryCheckInsRepository } from '@/repositories/in-memory/in-memory-checkins-repository.js'
import { ValidateCheckInUseCase } from './validate-checkin.js'
import { ResourceNotFoundError } from './errors/resource-not-found-error.js'

let checkInsRepository: InMemoryCheckInsRepository
let sut: ValidateCheckInUseCase

describe('Validate Check-in Use Case', () => {
    beforeEach(async () => {
        checkInsRepository = new InMemoryCheckInsRepository()
        sut = new ValidateCheckInUseCase(checkInsRepository)


        vi.useFakeTimers()
    })

    afterEach(() => {
        vi.useRealTimers()
    })

    it('deve ser possivel validar o check in', async () => {
        const createdcheckIn = await checkInsRepository.create({
            gym_id: 'gym-01',
            user_id: 'user-01',
        })

        const { checkIn } = await sut.execute({
            checkInId: createdcheckIn.id,
        })

        expect(checkIn.validated_at).toEqual(expect.any(Date))
        expect(checkInsRepository.items[0]?.validated_at).toEqual(expect.any(Date))
    })

    it('nao deve ser possivel validar um check in inexistente', async () => {
        await expect(() => 
            sut.execute({
            checkInId: 'check-in inexistente',
            }),
        ).rejects.toBeInstanceOf(ResourceNotFoundError)
    
    })

    it('nao deve ser possivel validar check in depois de 20 minutos depois de sua criacao', async () => {
        vi.setSystemTime(new Date(2017, 2, 17, 13, 40)) //para o brasil e 3 horas depois

        const createdcheckIn = await checkInsRepository.create({
            gym_id: 'gym-01',
            user_id: 'user-01',
        })

        const twentyOneMinutesInMs = 1000 * 60 * 21

        vi.advanceTimersByTime(twentyOneMinutesInMs)

        await expect(() => sut.execute({
            checkInId: createdcheckIn.id,
        })).rejects.toBeInstanceOf(Error)
    })

})