import { randomBytes, createHash } from "node:crypto";
import { cookies } from "next/headers";
import db from "@/lib/db";

// Nome do cookie de autenticação.
const COOKIE_NAME = "pi_session";

// Tempo de duração da sessão: 7 dias.
const SESSION_DURATION = 60 * 60 * 24 * 7;

// Gera o hash do token.
function gerarTokenHash(token) {
  return createHash("sha256").update(token).digest("hex");
}

// Cria uma nova sessão.
export async function criarSessao(usuarioId) {
  const token = randomBytes(32).toString("hex");
  const tokenHash = gerarTokenHash(token);

  await db.execute(
    `INSERT INTO sessoes
      (usuario_id, token_hash, expira_em)
     VALUES (?, ?, DATE_ADD(NOW(), INTERVAL 7 DAY))`,
    [usuarioId, tokenHash],
  );

  const cookieStore = await cookies();

  cookieStore.set(COOKIE_NAME, token, {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    path: "/",
    maxAge: SESSION_DURATION,
  });
}

// Identifica o usuário conectado.
export async function obterUsuarioSessao() {
  const cookieStore = await cookies();
  const token = cookieStore.get(COOKIE_NAME)?.value;

  if (!token) {
    return null;
  }

  const tokenHash = gerarTokenHash(token);

  const [usuarios] = await db.execute(
    `SELECT
        u.id,
        u.nome,
        u.email,
        u.perfil,
        u.avatar,
        u.turma_id
     FROM sessoes s
     INNER JOIN usuarios u
        ON u.id = s.usuario_id
     WHERE s.token_hash = ?
        AND s.expira_em > NOW()
        AND u.ativo = TRUE
     LIMIT 1`,
    [tokenHash],
  );

  return usuarios[0] || null;
}

// Encerra a sessão atual.
export async function encerrarSessao() {
  const cookieStore = await cookies();
  const token = cookieStore.get(COOKIE_NAME)?.value;

  if (token) {
    await db.execute("DELETE FROM sessoes WHERE token_hash = ?", [
      gerarTokenHash(token),
    ]);
  }

  cookieStore.delete(COOKIE_NAME);
}
