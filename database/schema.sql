CREATE DATABASE IF NOT EXISTS projeto_integrador
CHARACTER SET utf8mb4
COLLATE utf8mb4_unicode_ci;

USE projeto_integrador;

-- 01. TURMAS
CREATE TABLE IF NOT EXISTS turmas (
    id INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
    nome VARCHAR(100) NOT NULL,
    curso VARCHAR(150) NOT NULL,
    criado_em TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- 02. USUARIOS
CREATE TABLE IF NOT EXISTS usuarios (
    id INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
    turma_id INT UNSIGNED NULL,
    nome VARCHAR(150) NOT NULL,
    email VARCHAR(190) NOT NULL UNIQUE,
    senha_hash VARCHAR(255) NOT NULL,
    avatar VARCHAR(500) NULL,
    perfil ENUM('aluno', 'professor', 'admin')
        DEFAULT 'aluno',
    ativo BOOLEAN DEFAULT TRUE,
    criado_em TIMESTAMP DEFAULT CURRENT_TIMESTAMP,

    FOREIGN KEY (turma_id)
        REFERENCES turmas(id)
        ON DELETE SET NULL
);

-- 03. PROJETOS
CREATE TABLE IF NOT EXISTS projetos (
    id INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
    usuario_id INT UNSIGNED NOT NULL,
    titulo VARCHAR(200) NOT NULL,
    descricao TEXT NOT NULL,

    visibilidade ENUM(
        'publico',
        'turma',
        'privado'
    ) DEFAULT 'publico',

    github VARCHAR(500) NULL,
    demo VARCHAR(500) NULL,
    capa VARCHAR(500) NULL,

    criado_em TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    atualizado_em TIMESTAMP DEFAULT CURRENT_TIMESTAMP
        ON UPDATE CURRENT_TIMESTAMP,

    FOREIGN KEY (usuario_id)
        REFERENCES usuarios(id)
        ON DELETE CASCADE
);

-- 04. TECNOLOGIAS
CREATE TABLE IF NOT EXISTS tecnologias (
    id INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
    nome VARCHAR(100) NOT NULL UNIQUE
);

-- 05. PROJETO_TECNOLOGIAS
CREATE TABLE IF NOT EXISTS projeto_tecnologias (
    projeto_id INT UNSIGNED NOT NULL,
    tecnologia_id INT UNSIGNED NOT NULL,

    PRIMARY KEY (projeto_id, tecnologia_id),

    FOREIGN KEY (projeto_id)
        REFERENCES projetos(id)
        ON DELETE CASCADE,

    FOREIGN KEY (tecnologia_id)
        REFERENCES tecnologias(id)
        ON DELETE CASCADE
);

-- 06. ANEXOS
CREATE TABLE IF NOT EXISTS anexos (
    id INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
    projeto_id INT UNSIGNED NOT NULL,
    nome VARCHAR(255) NOT NULL,
    caminho VARCHAR(500) NOT NULL,
    tipo VARCHAR(100) NOT NULL,
    tamanho BIGINT UNSIGNED DEFAULT 0,
    criado_em TIMESTAMP DEFAULT CURRENT_TIMESTAMP,

    FOREIGN KEY (projeto_id)
        REFERENCES projetos(id)
        ON DELETE CASCADE
);

INSERT IGNORE INTO tecnologias (nome)
VALUES
    ('HTML'),
    ('CSS'),
    ('JavaScript'),
    ('TypeScript'),
    ('React'),
    ('Next.js'),
    ('Node.js'),
    ('Tailwind CSS'),
    ('MariaDB'),
    ('MySQL'),
    ('SQLite'),
    ('Python'),
    ('Git'),
    ('GitHub'),
    ('Figma');

    -- 07. SESSOES
CREATE TABLE IF NOT EXISTS sessoes (
    id BIGINT UNSIGNED AUTO_INCREMENT PRIMARY KEY,

    usuario_id INT UNSIGNED NOT NULL,

    token_hash CHAR(64) NOT NULL UNIQUE,

    expira_em DATETIME NOT NULL,

    criado_em TIMESTAMP DEFAULT CURRENT_TIMESTAMP,

    INDEX idx_sessoes_expiracao (expira_em),

    FOREIGN KEY (usuario_id)
        REFERENCES usuarios(id)
        ON DELETE CASCADE
);