import { NextResponse, connection } from "next/server";
import db from "@/lib/db";

// Verifica a conexão com o banco de dados.
export async function GET() {
  await connection();

  try {
    const [rows] = await db.query(`
      SELECT
        DATABASE() AS banco,
        NOW() AS horario
    `);

    return NextResponse.json({
      status: "online",
      mensagem: "Banco conectado com sucesso!",
      banco: rows[0].banco,
      horario: rows[0].horario,
    });
  } catch (erro) {
    console.error("Erro na conexão:", erro);

    return NextResponse.json(
      {
        status: "offline",
        mensagem: "Erro ao conectar com o banco.",
      },
      {
        status: 500,
      },
    );
  }
}
