import request from 'supertest'
import { app } from '@/app.js'
import { afterAll, beforeAll, describe, expect, it } from 'vitest'
import { createAndAuthenticateUser } from '@/utils/test/create-and-authenticate-user.js'

describe('Seach Gyms (e2e)', () => {
    beforeAll(async () => {
        await app.ready()
    })

    afterAll(async () => {
        await app.close()
    })
    
    it('deve ser possivel pesquisar por uma academia pelo titulo', async () => {
        const { token } = await createAndAuthenticateUser(app, true)
        
        await request(app.server)
            .post('/gyms')
            .set('Authorization', `Bearer ${token}`)
            .send({
                title: 'Academia da Esquina',
                description: 'Fica na esquina da rua',
                phone: '12312452',
                latitude: -20.3292672,
                longitude: -40.2849792,
            })

            await request(app.server)
                .post('/gyms')
                .set('Authorization', `Bearer ${token}`)
                .send({
                    title: 'Academia do Bairo',
                    description: 'Fica no bairro',
                    phone: '12312452',
                    latitude: -20.3292672,
                    longitude: -40.2849792,
                })
            
            const response = await request(app.server)
                .get('/gyms/search')
                .query({ query: 'Esquina' })
                .set('Authorization', `Bearer ${token}`)
                .send()

        expect(response.statusCode).toEqual(200)
        expect(response.body.gyms).toHaveLength(1)
        expect(response.body.gyms).toEqual([
            expect.objectContaining({
                title: 'Academia da Esquina',
            }),
        ])
    })
})