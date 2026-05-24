import request from 'supertest'
import { app } from '@/app.js'
import { afterAll, beforeAll, describe, expect, it } from 'vitest'
import { createAndAuthenticateUser } from '@/utils/test/create-and-authenticate-user.js'

describe('Create Gym (e2e)', () => {
    beforeAll(async () => {
        await app.ready()
    })

    afterAll(async () => {
        await app.close()
    })
    
    it('deve ser possivel criar uma academia', async () => {
        const { token } = await createAndAuthenticateUser(app, true)
        
        const response = await request(app.server)
            .post('/gyms')
            .set('Authorization', `Bearer ${token}`)
            .send({
                title: 'Academia da Esquina',
                description: 'Fica na esquina da rua',
                phone: '12312452',
                latitude: -20.3292672,
                longitude: -40.2849792,
            })

        expect(response.statusCode).toEqual(201)
    })
})