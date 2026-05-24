import { expect, describe, it, beforeEach, vi, afterEach } from 'vitest'
import { InMemoryCheckInsRepository } from '@/repositories/in-memory/in-memory-checkins-repository.js'
import { CheckInUseCase } from './checkin.js'
import { InMemoryGymsRepository } from '@/repositories/in-memory/in-memory-gyms-repository.js'
import { Decimal } from '@prisma/client/runtime/library'
import { MaxNumberOfCheckInsError } from './errors/max-number-of-checkin.js'
import { MaxDistanceError } from './errors/max-distance-error.js'

let checkInsRepository: InMemoryCheckInsRepository
let gymsRepository: InMemoryGymsRepository
let sut: CheckInUseCase

describe('Check-in Use Case', () => {
    beforeEach(async () => {
        checkInsRepository = new InMemoryCheckInsRepository()
        gymsRepository = new InMemoryGymsRepository()
        sut = new CheckInUseCase(checkInsRepository, gymsRepository)

        await gymsRepository.create({
            id: 'gym-01',
            title: 'Academia da Esquina',
            description: '',
            phone: '',
            latitude: -20.3292672,
            longitude: -40.2849792,
        })

        vi.useFakeTimers()
    })

    afterEach(() => {
        vi.useRealTimers()
    })

    it('o usuario deve conseguir fazer check in', async () => {


        const { checkIn } = await sut.execute({
            gymId: 'gym-01',
            userId: 'user-01',
            userLatitude: -20.3292672,
            userLongitude: -40.2849792,
        })

        expect(checkIn.id).toEqual(expect.any(String))
    })

    it('o usuario nao deve conseguir fazer check in duas vezes no mesmo dia', async () => {
        vi.setSystemTime(new Date(2019, 4, 14, 7, 30, 0))

        await sut.execute({
            gymId: 'gym-01',
            userId: 'user-01',
            userLatitude: -20.3292672,
            userLongitude: -40.2849792,
        })
        
        await expect(() => sut.execute({
            gymId: 'gym-01',
            userId: 'user-01',
            userLatitude: -20.3292672,
            userLongitude: -40.2849792,
        })).rejects.toBeInstanceOf(MaxNumberOfCheckInsError)
    })

    it('o usuario nao deve conseguir fazer check in duas vezes em dias diferentes', async () => {
        vi.setSystemTime(new Date(2019, 4, 14, 7, 30, 0))

        await sut.execute({
            gymId: 'gym-01',
            userId: 'user-01',
            userLatitude: -20.3292672,
            userLongitude: -40.2849792,
        })

        vi.setSystemTime(new Date(2019, 4, 15, 4, 30, 0))
        
        const {checkIn} = await sut.execute({
            gymId: 'gym-01',
            userId: 'user-01',
            userLatitude: -20.3292672,
            userLongitude: -40.2849792,
        })

        expect(checkIn.id).toEqual(expect.any(String))
    })

    it('o usuario nao deve conseguir fazer check in em uma academia distante', async () => {
        gymsRepository.items.push({
            id: 'gym-02',
            title: 'Academia da Esquina',
            description: '',
            phone: '',
            latitude: new Decimal(-20.3600243),
            longitude: new Decimal(-40.3147785),
        })

        expect(() => sut.execute({
            gymId: 'gym-02',
            userId: 'user-01',
            userLatitude: -20.3292672,
            userLongitude: -40.2849792,
        }),
    ).rejects.toBeInstanceOf(MaxDistanceError)
    })

})
