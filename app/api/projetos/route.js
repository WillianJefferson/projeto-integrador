import { NextResponse } from "next/server";
import db from "@/lib/db";
import { obterUsuarioSessao } from "@/lib/session";

// Opções de visibilidade permitidas.
const VISIBILIDADES = ["publico", "turma", "privado"];

// Verifica se um link é válido.
function validarLink(link) {
  if (!link) return true;

  try {
    const url = new URL(link);

    return url.protocol === "http:" || url.protocol === "https:";
  } catch {
    return false;
  }
}

// Publica um novo projeto.
export async function POST(request) {
  let conexao;
  let transacaoIniciada = false;

  try {
    // Identifica o usuário autenticado.
    const usuario = await obterUsuarioSessao();

    if (!usuario) {
      return NextResponse.json(
        { mensagem: "Você precisa estar autenticado." },
        { status: 401 },
      );
    }

    // Recebe os dados do formulário.
    let dados;

    try {
      dados = await request.json();
    } catch {
      return NextResponse.json({ mensagem: "JSON inválido." }, { status: 400 });
    }

    // Valida os tipos dos campos.
    if (
      typeof dados?.titulo !== "string" ||
      typeof dados?.descricao !== "string" ||
      typeof dados?.visibilidade !== "string" ||
      !Array.isArray(dados?.tecnologias) ||
      typeof (dados.github ?? "") !== "string" ||
      typeof (dados.demo ?? "") !== "string"
    ) {
      return NextResponse.json(
        { mensagem: "Dados do projeto inválidos." },
        { status: 400 },
      );
    }

    const titulo = dados.titulo.trim();
    const descricao = dados.descricao.trim();
    const visibilidade = dados.visibilidade;
    const github = (dados.github ?? "").trim();
    const demo = (dados.demo ?? "").trim();

    // Valida o título.
    if (titulo.length < 3 || titulo.length > 200) {
      return NextResponse.json(
        {
          mensagem: "O título deve ter entre 3 e 200 caracteres.",
        },
        { status: 400 },
      );
    }

    // Valida a descrição.
    if (descricao.length < 10 || descricao.length > 10000) {
      return NextResponse.json(
        {
          mensagem: "A descrição deve ter entre 10 e 10000 caracteres.",
        },
        { status: 400 },
      );
    }

    // Valida a visibilidade.
    if (!VISIBILIDADES.includes(visibilidade)) {
      return NextResponse.json(
        { mensagem: "Visibilidade inválida." },
        { status: 400 },
      );
    }

    // Projetos por turma exigem um aluno vinculado.
    if (visibilidade === "turma" && !usuario.turma_id) {
      return NextResponse.json(
        {
          mensagem: "Seu usuário ainda não está vinculado a uma turma.",
        },
        { status: 400 },
      );
    }

    // Valida os links.
    if (
      github.length > 500 ||
      demo.length > 500 ||
      !validarLink(github) ||
      !validarLink(demo)
    ) {
      return NextResponse.json(
        { mensagem: "Informe links HTTP ou HTTPS válidos." },
        { status: 400 },
      );
    }

    // Valida as tecnologias.
    if (
      dados.tecnologias.length > 30 ||
      dados.tecnologias.some(
        (item) =>
          typeof item !== "string" || !item.trim() || item.trim().length > 100,
      )
    ) {
      return NextResponse.json(
        { mensagem: "Lista de tecnologias inválida." },
        { status: 400 },
      );
    }

    // Remove tecnologias duplicadas.
    const tecnologias = [
      ...new Map(
        dados.tecnologias.map((item) => [
          item.trim().toLowerCase(),
          item.trim(),
        ]),
      ).values(),
    ];

    // Obtém uma conexão exclusiva do pool.
    conexao = await db.getConnection();

    // Inicia a transação.
    await conexao.beginTransaction();
    transacaoIniciada = true;

    // Insere o projeto no banco.
    const [resultado] = await conexao.execute(
      `INSERT INTO projetos (
        usuario_id,
        titulo,
        descricao,
        visibilidade,
        github,
        demo
      )
      VALUES (?, ?, ?, ?, ?, ?)`,
      [
        usuario.id,
        titulo,
        descricao,
        visibilidade,
        github || null,
        demo || null,
      ],
    );

    const projetoId = resultado.insertId;

    // Cadastra e relaciona cada tecnologia.
    for (const tecnologia of tecnologias) {
      await conexao.execute(
        `INSERT INTO tecnologias (nome)
         VALUES (?)
         ON DUPLICATE KEY UPDATE nome = nome`,
        [tecnologia],
      );

      const [registros] = await conexao.execute(
        `SELECT id
         FROM tecnologias
         WHERE nome = ?
         LIMIT 1`,
        [tecnologia],
      );

      const tecnologiaId = registros[0].id;

      await conexao.execute(
        `INSERT INTO projeto_tecnologias (
          projeto_id,
          tecnologia_id
        )
        VALUES (?, ?)
        ON DUPLICATE KEY UPDATE
          tecnologia_id = tecnologia_id`,
        [projetoId, tecnologiaId],
      );
    }

    // Confirma todas as operações.
    await conexao.commit();
    transacaoIniciada = false;

    return NextResponse.json(
      {
        mensagem: "Projeto publicado com sucesso!",
        projeto: {
          id: projetoId,
          titulo,
          visibilidade,
          usuario_id: usuario.id,
          tecnologias,
        },
      },
      { status: 201 },
    );
  } catch (erro) {
    // Desfaz alterações em caso de falha.
    if (conexao && transacaoIniciada) {
      try {
        await conexao.rollback();
      } catch (erroRollback) {
        console.error("Erro no rollback:", erroRollback);
      }
    }

    console.error("Erro ao publicar projeto:", erro);

    return NextResponse.json(
      { mensagem: "Erro interno ao publicar projeto." },
      { status: 500 },
    );
  } finally {
    // Libera a conexão para o pool.
    if (conexao) {
      conexao.release();
    }
  }
}
