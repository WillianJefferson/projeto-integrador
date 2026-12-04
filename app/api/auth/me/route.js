import { NextResponse } from "next/server";
import { obterUsuarioSessao } from "@/lib/session";

// Consulta o usuário autenticado.
export async function GET() {
  try {
    const usuario = await obterUsuarioSessao();

    if (!usuario) {
      return NextResponse.json(
        { mensagem: "Usuário não autenticado." },
        { status: 401 },
      );
    }

    return NextResponse.json(
      {
        autenticado: true,
        usuario,
      },
      {
        headers: {
          "Cache-Control": "no-store",
        },
      },
    );
  } catch (erro) {
    console.error("Erro na consulta da sessão:", erro);

    return NextResponse.json(
      { mensagem: "Erro ao consultar usuário." },
      { status: 500 },
    );
  }
}
