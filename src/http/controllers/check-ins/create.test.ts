import request from 'supertest'
import { app } from '@/app.js'
import { afterAll, beforeAll, describe, expect, it } from 'vitest'
import { createAndAuthenticateUser } from '@/utils/test/create-and-authenticate-user.js'
import { prisma } from '@/lib/prisma.js'

describe('Create Check-in (e2e)', () => {
    beforeAll(async () => {
        await app.ready()
    })

    afterAll(async () => {
        await app.close()
    })
    
    it('deve ser possivel criar um check-in', async () => {
        const { token } = await createAndAuthenticateUser(app)
        
        const gym = await prisma.gym.create({
            data: {
                title: 'Academia da Esquina',
                latitude: -20.3292672,
                longitude: -40.2849792,
            }
        })

        const response = await request(app.server)
            .post(`/gyms/${gym.id}/check-ins`)
            .set('Authorization', `Bearer ${token}`)
            .send({
                latitude: -20.3292672,
                longitude: -40.2849792,
            })

        expect(response.statusCode).toEqual(201)
    })
})