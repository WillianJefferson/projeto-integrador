import { NextResponse } from "next/server";
import { encerrarSessao } from "@/lib/session";

// Encerra a sessão do usuário.
export async function POST() {
  try {
    await encerrarSessao();

    return NextResponse.json({
      mensagem: "Sessão encerrada com sucesso!",
    });
  } catch (erro) {
    console.error("Erro no logout:", erro);

    return NextResponse.json(
      { mensagem: "Erro ao encerrar sessão." },
      { status: 500 },
    );
  }
}
