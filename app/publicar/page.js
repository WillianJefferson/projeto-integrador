import PageMain from "@/components/PageMain";
import PublicarForm from "@/components/PublicarForm";
import "./publicar.css";

import { Suspense } from "react";
import { redirect } from "next/navigation";
import { obterUsuarioSessao } from "@/lib/session";

// Componente principal da página.
export default function Home() {
  return (
    <Suspense fallback={<p>Carregando...</p>}>
      <PublicarConteudo />
    </Suspense>
  );
}

// Conteúdo protegido pela autenticação.
async function PublicarConteudo() {
  // Consulta o usuário conectado.
  const usuario = await obterUsuarioSessao();

  // Impede o acesso sem autenticação.
  if (!usuario) {
    redirect("/entrada");
  }

  return (
    <PageMain>
      <PublicarForm
        usuario={{
          nome: usuario.nome,
          turma_id: usuario.turma_id,
        }}
      />
    </PageMain>
  );
}
