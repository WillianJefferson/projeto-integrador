import PageMain from "@/components/PageMain";
import "./publicar.css";

import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faGithub } from "@fortawesome/free-brands-svg-icons";
import {
  faFile,
  faImage,
  faLink,
  faVideo,
} from "@fortawesome/free-solid-svg-icons";

import Image from "next/image";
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

  // Impede o acesso de usuários não autenticados.
  if (!usuario) {
    redirect("/entrada");
  }

  return (
    <PageMain>
      <div className="overlay">
        <div className="modal">
          <header className="modal-header">
            <h2>
              <i className="fa-solid fa-laptop-code"></i>
              Enviar Projeto
            </h2>

            <button id="btnClose" className="btn-close" type="button">
              <i className="fa-solid fa-xmark"></i>
            </button>
          </header>

          {/* Informações do usuário conectado. */}
          <section className="usuario">
            <Image
              src="/avatar-example.jpg"
              alt="Usuário"
              width={100}
              height={100}
              className="w-100 h-100 avatar"
            />

            <div>
              {/* Exibe o nome real do usuário. */}
              <h3>{usuario.nome}</h3>

              <select id="visibilidade">
                <option value="Público">Público</option>
                <option value="Somente Turma">Somente Turma</option>
                <option value="Privado">Privado</option>
              </select>
            </div>
          </section>

          {/* Formulário de publicação do projeto. */}
          <form id="formProjeto">
            <input
              type="text"
              id="titulo"
              placeholder="Título do Projeto"
              required
            />

            <div className="editor-container">
              <label>Descrição do Projeto</label>

              <div
                id="editorDescricao"
                className="editor-descricao"
                contentEditable={true}
                data-placeholder="Conte um pouco sobre seu projeto..."
              ></div>

              <div
                id="areaDropDescricao"
                className="area-drop-descricao relative"
              >
                <i className="fa-solid fa-cloud-arrow-up"></i>

                <p>Arraste imagens ou PDFs aqui</p>
                <span>ou clique para selecionar</span>

                <input
                  type="file"
                  id="arquivosDescricao"
                  accept="image/*,.pdf"
                  multiple
                  className="w-full h-full absolute left-0 top-0 opacity-0 cursor-pointer"
                />
              </div>
            </div>

            {/* Tecnologias utilizadas no projeto. */}
            <input
              type="text"
              id="tecnologias"
              placeholder="Tecnologias utilizadas: HTML, CSS, JavaScript, React..."
            />

            {/* Seleção da pasta do projeto. */}
            <div className="upload">
              <label className="drop-area">
                <i className="fa-solid fa-folder-open"></i>

                <h3>Arraste a pasta do projeto</h3>
                <p>ou clique para selecionar</p>

                <input
                  type="file"
                  id="pastaProjeto"
                  webkitdirectory=""
                  directory=""
                  multiple
                  hidden
                />
              </label>
            </div>

            <div id="listaArquivos" className="lista-arquivos">
              Nenhuma pasta selecionada.
            </div>

            {/* Barra de anexos. */}
            <div className="barra-anexos">
              {[
                {
                  icon: faImage,
                  id: "btnImagem",
                  titulo: "Adicionar imagem",
                },
                {
                  icon: faVideo,
                  id: "btnVideo",
                  titulo: "Adicionar vídeo",
                },
                {
                  icon: faFile,
                  id: "btnPdf",
                  titulo: "Adicionar arquivo",
                },
                {
                  icon: faGithub,
                  id: "btnGithub",
                  titulo: "Adicionar GitHub",
                },
                {
                  icon: faLink,
                  id: "btnLink",
                  titulo: "Adicionar link",
                },
              ].map((item) => {
                return (
                  <button
                    key={item.id}
                    type="button"
                    id={item.id}
                    title={item.titulo}
                  >
                    <FontAwesomeIcon icon={item.icon} size="2x" />
                  </button>
                );
              })}
            </div>

            {/* Campos de seleção dos anexos. */}
            <input
              type="file"
              id="inputImagem"
              accept="image/*"
              multiple
              hidden
            />

            <input type="file" id="inputVideo" accept="video/*" hidden />

            <input type="file" id="inputPdf" accept=".pdf" hidden />

            <div id="anexos" className="anexos"></div>

            {/* Links externos do projeto. */}
            <div className="links">
              <input type="url" id="github" placeholder="Link do GitHub" />

              <input type="url" id="demo" placeholder="Link da Demonstração" />
            </div>

            {/* Botões do formulário. */}
            <footer className="acoes">
              <button type="button" className="cancelar">
                Cancelar
              </button>

              <button type="submit" className="publicar">
                <i className="fa-solid fa-upload"></i>
                Enviar Projeto
              </button>
            </footer>
          </form>
        </div>
      </div>
    </PageMain>
  );
}
