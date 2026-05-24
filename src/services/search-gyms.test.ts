import { expect, describe, it, beforeEach } from 'vitest'
import { InMemoryGymsRepository } from '@/repositories/in-memory/in-memory-gyms-repository.js'
import { SearchGymsUseCase } from './search-gyms.js'

let gymsRepository: InMemoryGymsRepository
let sut: SearchGymsUseCase

describe('Search Gyms Use Case', () => {
    beforeEach(async () => {
        gymsRepository = new InMemoryGymsRepository()
        sut = new SearchGymsUseCase(gymsRepository)
    })

    it('deve conseguir pesquisar por academias', async () => {
        await gymsRepository.create({
            title: 'Academia da Esquina',
            description: null,
            phone: null,
            latitude: -20.3292672,
            longitude: -40.2849792,
        })

        await gymsRepository.create({
            title: 'Academia do Bairro',
            description: null,
            phone: null,
            latitude: -20.3292672,
            longitude: -40.2849792,
        })

        const { gyms } = await sut.execute({
            query: 'Esquina',
            page: 1,
        })

        expect(gyms).toHaveLength(1)
        expect(gyms).toEqual([
            expect.objectContaining({ title: 'Academia da Esquina' }),
        ])
    })

    it('deve conseguir busca de academias paginada', async () => {
        for(let i = 1; i <= 22; i++) {
            await gymsRepository.create({
                title: `Academia do Bairro ${i}`,
                description: null,
                phone: null,
                latitude: -20.3292672,
                longitude: -40.2849792,
            })
        }

        const { gyms } = await sut.execute({
            query: 'Bairro',
            page: 2,
        })

        expect(gyms).toHaveLength(2)
        expect(gyms).toEqual([
            expect.objectContaining({ title: 'Academia do Bairro 21' }),
            expect.objectContaining({ title: 'Academia do Bairro 22' }),
        ])
    })
})