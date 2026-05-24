# App

GymPass style app.

## Requisitos funcionais

- [X] Deve ser possivel se cadastrar;
- [X] Deve ser possivel se autenticar;
- [X] Deve ser possivel obter o perfil de um usuario logado;
- [X] Deve ser possivel obter o numero de check-ins realizados pelo usuario logado;
- [X] Deve ser possivel o usuario obter seu historico de check-ins;
- [X] Deve ser possivel o usuario buscar academias proximas (ate 10km);
- [X] Deve ser possivel o usuario buscar academias pelo nome;
- [X] Deve ser possivel o usuario realizar check-in em uma academia;
- [X] Deve ser possivel validar o check-in de um usuario;
- [X] Deve ser possivel cadastrar uma academia;

## Regras de negócio

- [X] O usuario nao deve poser se cadastrar com um email duplicado;
- [X] O usuario nao pode fazer 2 check-ins no mesmo dia;
- [X] O usuario nao pode fazer check-in se nao estiver perto da academia;
- [X] O check-in so pode ser validado ate 20 min apos criado;
- [X] O check-in so pode ser validado por administradores;
- [X] A academia so pode ser cadastrada por administradores.

## Requisitos não-funcionais

- [X] A senha do usuario precisa estar criptografada;
- [X] Os dados da aplicacao precisam estar persistidos em um banco PostGreSQL;
- [X] Todas listas de dados precisam estar paginadas com 20 itens por pagina;
- [X] O usuario deve ser identificado por um JWT (JSON Web Token).
