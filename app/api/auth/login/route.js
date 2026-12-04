import { NextResponse } from "next/server";
import db from "@/lib/db";
import { verificarSenha } from "@/lib/auth";
import { criarSessao, encerrarSessao } from "@/lib/session";

// Autentica o usuário.
export async function POST(request) {
  try {
    const dados = await request.json();

    // Valida os dados recebidos.
    if (typeof dados?.email !== "string" || typeof dados?.senha !== "string") {
      return NextResponse.json(
        { mensagem: "Informe o e-mail e a senha." },
        { status: 400 },
      );
    }

    const email = dados.email.trim().toLowerCase();
    const senha = dados.senha;

    if (!email || !senha) {
      return NextResponse.json(
        { mensagem: "Preencha todos os campos." },
        { status: 400 },
      );
    }

    if (email.length > 190 || Buffer.byteLength(senha, "utf8") > 72) {
      return NextResponse.json(
        { mensagem: "Credenciais inválidas." },
        { status: 400 },
      );
    }

    // Procura o usuário no banco.
    const [usuarios] = await db.execute(
      `SELECT
          id,
          nome,
          email,
          senha_hash,
          perfil,
          ativo
       FROM usuarios
       WHERE email = ?
       LIMIT 1`,
      [email],
    );

    const usuario = usuarios[0];

    // Verifica se o usuário existe.
    if (!usuario) {
      return NextResponse.json(
        { mensagem: "E-mail ou senha incorretos." },
        { status: 401 },
      );
    }

    // Compara a senha com o hash.
    const senhaValida = await verificarSenha(senha, usuario.senha_hash);

    if (!senhaValida || !usuario.ativo) {
      return NextResponse.json(
        { mensagem: "E-mail ou senha incorretos." },
        { status: 401 },
      );
    }

    // Encerra uma eventual sessão anterior.
    await encerrarSessao();

    // Cria uma nova sessão.
    await criarSessao(usuario.id);

    return NextResponse.json({
      mensagem: "Login realizado com sucesso!",
      usuario: {
        id: usuario.id,
        nome: usuario.nome,
        email: usuario.email,
        perfil: usuario.perfil,
      },
    });
  } catch (erro) {
    console.error("Erro no login:", erro);

    return NextResponse.json(
      { mensagem: "Erro interno ao realizar login." },
      { status: 500 },
    );
  }
}
