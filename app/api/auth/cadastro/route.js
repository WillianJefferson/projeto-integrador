import { NextResponse } from "next/server";
import db from "@/lib/db";
import { gerarHash } from "@/lib/auth";

// Recebe os dados enviados pelo formulário de cadastro.
export async function POST(request) {
  try {
    const dados = await request.json();

    // Valida os tipos dos campos.
    if (
      typeof dados.nome !== "string" ||
      typeof dados.email !== "string" ||
      typeof dados.senha !== "string" ||
      typeof dados.confirmarSenha !== "string"
    ) {
      return NextResponse.json(
        { mensagem: "Preencha todos os campos." },
        { status: 400 },
      );
    }

    const nome = dados.nome.trim();
    const email = dados.email.trim().toLowerCase();
    const senha = dados.senha;
    const confirmarSenha = dados.confirmarSenha;

    // Valida os campos obrigatórios.
    if (!nome || !email || !senha || !confirmarSenha) {
      return NextResponse.json(
        { mensagem: "Preencha todos os campos." },
        { status: 400 },
      );
    }

    // Valida o tamanho do nome.
    if (nome.length < 3 || nome.length > 150) {
      return NextResponse.json(
        { mensagem: "Informe um nome válido." },
        { status: 400 },
      );
    }

    // Valida o formato do e-mail.
    const emailValido = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!emailValido.test(email) || email.length > 190) {
      return NextResponse.json(
        { mensagem: "Informe um e-mail válido." },
        { status: 400 },
      );
    }

    // Valida o tamanho da senha.
    if (senha.length < 8 || Buffer.byteLength(senha, "utf8") > 72) {
      return NextResponse.json(
        {
          mensagem:
            "A senha deve ter no mínimo 8 caracteres e no máximo 72 bytes.",
        },
        { status: 400 },
      );
    }

    // Verifica se as senhas são iguais.
    if (senha !== confirmarSenha) {
      return NextResponse.json(
        { mensagem: "As senhas não coincidem." },
        { status: 400 },
      );
    }

    // Verifica se o e-mail já está cadastrado.
    const [usuarios] = await db.execute(
      "SELECT id FROM usuarios WHERE email = ?",
      [email],
    );

    if (usuarios.length > 0) {
      return NextResponse.json(
        { mensagem: "Este e-mail já está cadastrado." },
        { status: 409 },
      );
    }

    // Protege a senha antes de salvar.
    const senhaHash = await gerarHash(senha);

    // Insere o novo usuário no banco.
    const [resultado] = await db.execute(
      `INSERT INTO usuarios
      (nome, email, senha_hash, perfil)
      VALUES (?, ?, ?, ?)`,
      [nome, email, senhaHash, "aluno"],
    );

    // Retorna a confirmação do cadastro.
    return NextResponse.json(
      {
        mensagem: "Usuário cadastrado com sucesso!",
        usuario: {
          id: resultado.insertId,
          nome,
          email,
          perfil: "aluno",
        },
      },
      { status: 201 },
    );
  } catch (erro) {
    // Impede cadastros duplicados simultâneos.
    if (erro.code === "ER_DUP_ENTRY") {
      return NextResponse.json(
        { mensagem: "Este e-mail já está cadastrado." },
        { status: 409 },
      );
    }

    console.error("Erro no cadastro:", erro);

    return NextResponse.json(
      { mensagem: "Erro interno ao cadastrar usuário." },
      { status: 500 },
    );
  }
}
