import bcrypt from "bcryptjs";

// Define o custo computacional do hash.
const SALT_ROUNDS = 12;

// Gera um hash seguro da senha.
export async function gerarHash(senha) {
  return await bcrypt.hash(senha, SALT_ROUNDS);
}

// Compara a senha informada com o hash armazenado.
export async function verificarSenha(senha, hash) {
  return await bcrypt.compare(senha, hash);
}
