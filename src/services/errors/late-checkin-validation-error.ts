export class LateCheckInValidiationError extends Error {
    constructor() {
        super('O check-in so pode ser validado em ate 20 minutos depois de sua criacao.')
    }
}