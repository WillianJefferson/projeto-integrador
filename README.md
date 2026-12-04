# Projeto Integrador ( Senac )

<strong style="font-size: 1.5em">Técnico em Informática para Internet:</strong>

O curso de Técnico em Informática para Internet ensina a desenvolver, implementar e manter aplicações e sistemas para a internet. Abrange programação, desenvolvimento web, bancos de dados, design de interfaces, redes, segurança da informação e gerenciamento de projetos. Durante o curso, o aluno aprende a criar sites e aplicações, desenvolver sistemas com integração a bancos de dados, construir interfaces responsivas, trabalhar com tecnologias de front-end e back-end e compreender os fundamentos da infraestrutura e segurança de aplicações web. Ao concluir o curso, o profissional estará preparado para atuar no desenvolvimento web, criação e manutenção de sistemas, administração de bancos de dados e suporte a aplicações e serviços para internet.

---

### Algumas tecnologias utilizadas:

<div>
    <a href="https://www.figma.com" target='_blank' rel='noopener noreferrer'>
        <img src="./public/logo-figma.svg" width="75px" height="75px"/>
    </a>
    <a href="https://nextjs.org" target='_blank' rel='noopener noreferrer'>
        <img src="./public/logo-next-light.svg" width="75px" height="75px"/>
    </a>
    <a href="https://developer.mozilla.org/pt-BR/docs/Web/HTML" target='_blank' rel='noopener noreferrer'>
        <img src="./public/logo-html.png" width="75px" height="75px"/>
    </a>
    <a href="https://developer.mozilla.org/pt-BR/docs/Web/CSS" target='_blank' rel='noopener noreferrer'>
        <img src="./public/logo-css.svg" width="75px" height="75px"/>
    </a>
    <a href="https://developer.mozilla.org/pt-BR/docs/Web/JavaScript" target='_blank' rel='noopener noreferrer'>
        <img src="./public/logo-java-script.png" width="75px" height="75px"/>
    </a>
    <a href="https://tailwindcss.com" target='_blank' rel='noopener noreferrer'>
        <img src="./public/logo-tailwind.png" width="75px" height="75px"/>
    </a>
    <a href="https://vercel.com" target='_blank' rel='noopener noreferrer'>
        <img src="./public/logo-vercel.svg" width="75px" height="75px"/>
    </a>
    <a href="https://mariadb.org" target='_blank' rel='noopener noreferrer'>
        <img src="./public/logo-mariadb.png" width="75px" height="75px"/>
    </a>
</div>

---

### Participantes:

- Lucas Ferreira Silva
- Ially **! Complete e corrija seu nome em caso de erro !**
- Kennedy **! Complete e corrija seu nome em caso de erro !**
- Ione **! Complete e corrija seu nome em caso de erro !**
- Brayan **! Complete e corrija seu nome em caso de erro !**
- Vinícius **! Complete e corrija seu nome em caso de erro !**
- Gabriel **! Complete e corrija seu nome em caso de erro !**
- Agnelo **! Complete e corrija seu nome em caso de erro !**
- Lorena **! Complete e corrija seu nome em caso de erro !**
- Sérgio **! Complete e corrija seu nome em caso de erro !**

---

### Links Importantes:

- Protótipo no Figma:

  > [**Clique aqui para visualizar.**](https://www.figma.com/design/DTWL549RTgFl28tVrWxldS/Reposit%C3%B3rio-de-projetos-senac?node-id=0-1&t=EOhf0fnbrVIUw5NJ-1)

---

- Repositório no Github:

  > [**Clique aqui para visualizar.**](https://github.com/lucasdevsilva26/senac-projeto-pi.git)

---

Este é um projeto [Next.js](https://nextjs.org) project inicializado com [`create-next-app`](https://github.com/vercel/next.js/tree/canary/packages/create-next-app).

---

## Integração com Banco de Dados

O projeto utiliza Next.js, MySQL2 e MariaDB para integração entre frontend, backend e banco de dados.

### Funcionalidades implementadas

- Conexão com o MariaDB.
- Cadastro e autenticação de usuários.
- Proteção de senhas com bcryptjs.
- Login, logout e gerenciamento de sessões.
- Autenticação através de cookies HttpOnly.
- Proteção das páginas de projetos e publicação.
- Exibição do nome do usuário autenticado.

## Configuração do ambiente

### 1. Instalar as dependências

```bash
npm install
```

### 2. Configurar o HeidiSQL

| Configuração   | Valor                    |
| -------------- | ------------------------ |
| Nome da sessão | Projeto Integrador SENAC |
| Servidor/IP    | 127.0.0.1                |
| Usuário        | root                     |
| Senha          | Senha local do MariaDB   |
| Porta          | 3309                     |
| Banco de dados | projeto_integrador       |

Caso o MariaDB utilize a porta padrão 3306, ajuste também as variáveis de ambiente.

### 3. Criar o banco de dados

Execute o conteúdo do arquivo `database/schema.sql` no HeidiSQL.

Crie o usuário responsável pela conexão da aplicação:

```sql
CREATE USER IF NOT EXISTS
'pi_app'@'127.0.0.1'
IDENTIFIED BY 'SUA_SENHA';

GRANT SELECT, INSERT, UPDATE, DELETE
ON projeto_integrador.*
TO 'pi_app'@'127.0.0.1';
```

### 4. Configurar as variáveis de ambiente

Crie o arquivo `.env.local` na raiz do projeto, utilizando o `.env.example` como referência:

```env
DB_HOST=127.0.0.1
DB_PORT=3309
DB_USER=pi_app
DB_PASSWORD="SUA_SENHA"
DB_NAME=projeto_integrador
```

**Importante:** utilize a senha cadastrada no MariaDB. Nunca envie o `.env.local` ao GitHub.

### 5. Executar o projeto

```bash
npm run dev
```

- Aplicação: http://localhost:3001
- Cadastro: http://localhost:3001/cadastro
- Login: http://localhost:3001/entrada
- Teste do banco: http://localhost:3001/api/health

## Endpoints da API

| Método | Rota               | Função                      |
| ------ | ------------------ | --------------------------- |
| GET    | /api/health        | Testar conexão              |
| POST   | /api/auth/cadastro | Cadastrar usuário           |
| POST   | /api/auth/login    | Autenticar usuário          |
| POST   | /api/auth/logout   | Encerrar sessão             |
| GET    | /api/auth/me       | Consultar usuário conectado |

## Status do desenvolvimento

- [x] Modelagem do banco de dados
- [x] Integração com MariaDB
- [x] Cadastro de usuários
- [x] Login e logout
- [x] Gerenciamento de sessões
- [x] Proteção de páginas
- [ ] Publicação de projetos
- [ ] Upload de arquivos
- [ ] Vitrine dinâmica
- [ ] Edição e exclusão de projetos

**Responsável pela integração:** Ially Schinke.
