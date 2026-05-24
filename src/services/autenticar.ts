import type { UsersRepository } from "@/repositories/users-repository.js";
import { CredencialInvalidaError } from "./errors/credencial-invalida-error.js";
import type { User } from "@prisma/client";
import { compare } from "bcryptjs";

interface AutenticarUseCaseRequest {
    email: string
    password: string
}

interface AutenticarUseCaseResponse {
    user: User
}

export class AutenticarUseCase {
    constructor(
        private usersRepository: UsersRepository,
    ) {}

    async execute({
        email, password 
    }: AutenticarUseCaseRequest): Promise<AutenticarUseCaseResponse> {
        const user = await this.usersRepository.findByEmail(email)

        if (!user) {
            throw new CredencialInvalidaError()
        }

        const doesPasswordMatches = await compare(password, user.password_hash)
        
        if (!doesPasswordMatches) {
            throw new CredencialInvalidaError()
        }

        return {
            user,
        }
    }
}