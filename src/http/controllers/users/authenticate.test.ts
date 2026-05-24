import request from 'supertest'
import { app } from '@/app.js'
import { afterAll, beforeAll, describe, expect, it } from 'vitest'

describe('Authenticate (e2e)', () => {
    beforeAll(async () => {
        await app.ready()
    })

    afterAll(async () => {
        await app.close()
    })
    
    it('deve ser possivel autenticar-se', async () => {
        await request(app.server).post('/users').send({
            name: 'Fulano de tal',
            email: 'fulanodetal@exemplo.com',
            password: '123456',
        })
        
        const response = await request(app.server).post('/sessions').send({
            email: 'fulanodetal@exemplo.com',
            password: '123456',
        })
        
        expect(response.statusCode).toEqual(200)
        expect(response.body).toEqual({
            token: expect.any(String),
        })
    })
})