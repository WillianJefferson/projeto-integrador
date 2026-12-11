import PageMain from "@/components/PageMain";
import "./projetos.css";

import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faUser } from "@fortawesome/free-solid-svg-icons";

import { Suspense } from "react";
import { redirect } from "next/navigation";
import { obterUsuarioSessao } from "@/lib/session";
import LogoutButton from "@/components/LogoutButton";

// Componente principal da página.
export default function Home() {
  return (
    <Suspense fallback={<p>Carregando...</p>}>
      <ProjetosConteudo />
    </Suspense>
  );
}

// Conteúdo protegido pela autenticação.
async function ProjetosConteudo() {
  // Consulta o usuário conectado.
  const usuario = await obterUsuarioSessao();

  // Redireciona para o login caso não exista uma sessão válida.
  if (!usuario) {
    redirect("/entrada");
  }

  return (
    <PageMain>
      <div className="container flex-1 min-w-full">
        <div className="top-left-title">Vitrine</div>

        <div className="sidebar">
          <div className="profile-card">
            <div className="profile-info">
              {/* Exibe o nome real do usuário conectado. */}
              <span className="profile-name">{usuario.nome}</span>

              <a href="#" className="profile-link">
                Configurações do perfil
              </a>
            </div>

            <div className="profile-avatar">
              <FontAwesomeIcon icon={faUser} size="2x" />
            </div>
          </div>

          {/* Menu lateral. */}
          <div className="menu-item active">Meus Projetos</div>

          <div className="menu-item">Vitrine de projetos</div>

          <div className="menu-item">Vitrine de projetos</div>

          <div className="menu-item">Vitrine de projetos</div>

          <div className="menu-item">Vitrine de projetos</div>

          <div className="menu-item">Vitrine de projetos</div>

          {/* Botão para encerrar a sessão. */}
          <LogoutButton />
        </div>

        {/* Área de exibição dos projetos. */}
        <div className="main-content">
          {[1, 2, 3, 4, 5, 6, 7, 8, 9].map((project) => {
            return (
              <div key={project} className="project-card">
                <div className="project-image"></div>

                <span className="project-title">Titulo do projeto...</span>
              </div>
            );
          })}
        </div>
      </div>
    </PageMain>
  );
}
