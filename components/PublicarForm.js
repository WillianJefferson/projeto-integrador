"use client";

import { useState, useRef } from "react";
import { useRouter } from "next/navigation";
import Image from "next/image";

import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faGithub } from "@fortawesome/free-brands-svg-icons";

import {
  faFile,
  faImage,
  faLink,
  faVideo,
  faXmark,
  faLaptopCode,
  faUpload,
  faFolderOpen,
  faCloudArrowUp,
} from "@fortawesome/free-solid-svg-icons";

export default function PublicarForm({ usuario }) {
  const router = useRouter();
  const editorRef = useRef(null);
  const githubRef = useRef(null);
  const demoRef = useRef(null);
  const enviandoRef = useRef(false);

  // Dados iniciais do formulário.
  const dadosIniciais = {
    titulo: "",
    tecnologias: "",
    visibilidade: "publico",
    github: "",
    demo: "",
  };

  const [dados, setDados] = useState(dadosIniciais);
  const [carregando, setCarregando] = useState(false);
  const [mensagem, setMensagem] = useState("");
  const [sucesso, setSucesso] = useState(false);

  // Atualiza os campos preenchidos.
  function atualizarCampo(evento) {
    const { name, value } = evento.target;

    setDados((anterior) => ({
      ...anterior,
      [name]: value,
    }));
  }

  // Envia o projeto para a API.
  async function publicarProjeto(evento) {
    evento.preventDefault();

    if (enviandoRef.current) return;

    setMensagem("");
    setSucesso(false);

    // Obtém a descrição em texto simples.
    const descricao = editorRef.current?.innerText.trim() || "";

    // Separa as tecnologias pelas vírgulas.
    const tecnologias = dados.tecnologias
      .split(",")
      .map((item) => item.trim())
      .filter(Boolean);

    // Valida o título.
    if (dados.titulo.trim().length < 3) {
      setMensagem("O título deve ter pelo menos 3 caracteres.");
      return;
    }

    // Valida a descrição.
    if (descricao.length < 10) {
      setMensagem("A descrição deve ter pelo menos 10 caracteres.");
      return;
    }

    if (descricao.length > 10000) {
      setMensagem("A descrição é muito extensa.");
      return;
    }

    // Valida a publicação por turma.
    if (dados.visibilidade === "turma" && !usuario.turma_id) {
      setMensagem("Você ainda não está vinculado a uma turma.");
      return;
    }

    enviandoRef.current = true;
    setCarregando(true);

    try {
      // Envia os dados ao backend.
      const resposta = await fetch("/api/projetos", {
        method: "POST",

        headers: {
          "Content-Type": "application/json",
        },

        body: JSON.stringify({
          titulo: dados.titulo.trim(),
          descricao,
          tecnologias,
          visibilidade: dados.visibilidade,
          github: dados.github.trim(),
          demo: dados.demo.trim(),
        }),
      });

      // Redireciona caso a sessão tenha expirado.
      if (resposta.status === 401) {
        router.replace("/entrada");
        return;
      }

      const resultado = await resposta.json();

      // Exibe erros retornados pela API.
      if (!resposta.ok) {
        setMensagem(
          resultado.mensagem || "Não foi possível publicar o projeto.",
        );

        return;
      }

      // Confirma a publicação.
      setSucesso(true);
      setMensagem(resultado.mensagem || "Projeto publicado com sucesso!");

      // Limpa o formulário após o cadastro.
      setDados(dadosIniciais);

      if (editorRef.current) {
        editorRef.current.innerText = "";
      }
    } catch (erro) {
      console.error("Erro ao publicar:", erro);

      setMensagem(
        "Não foi possível confirmar a publicação. Verifique sua conexão.",
      );
    } finally {
      enviandoRef.current = false;
      setCarregando(false);
    }
  }

  // Retorna para a vitrine.
  function cancelarPublicacao() {
    if (enviandoRef.current) return;

    router.push("/projetos");
  }

  return (
    <div className="overlay">
      <div className="modal">
        {/* Cabeçalho do formulário. */}
        <header className="modal-header">
          <h2>
            <FontAwesomeIcon icon={faLaptopCode} />
            Enviar Projeto
          </h2>

          <button
            id="btnClose"
            className="btn-close"
            type="button"
            onClick={cancelarPublicacao}
            disabled={carregando}
            aria-label="Fechar publicação"
          >
            <FontAwesomeIcon icon={faXmark} />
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
            <h3>{usuario.nome}</h3>

            <select
              id="visibilidade"
              name="visibilidade"
              value={dados.visibilidade}
              onChange={atualizarCampo}
              disabled={carregando}
              aria-label="Visibilidade do projeto"
            >
              <option value="publico">Público</option>

              <option value="turma" disabled={!usuario.turma_id}>
                Somente Turma
              </option>

              <option value="privado">Privado</option>
            </select>
          </div>
        </section>

        {/* Formulário de publicação. */}
        <form id="formProjeto" onSubmit={publicarProjeto}>
          <input
            type="text"
            id="titulo"
            name="titulo"
            placeholder="Título do Projeto"
            value={dados.titulo}
            onChange={atualizarCampo}
            minLength={3}
            maxLength={200}
            disabled={carregando}
            required
          />

          {/* Editor de descrição. */}
          <div className="editor-container">
            <label>Descrição do Projeto</label>

            <div
              ref={editorRef}
              id="editorDescricao"
              className="editor-descricao"
              contentEditable={!carregando}
              role="textbox"
              aria-label="Descrição do projeto"
              aria-multiline="true"
              data-placeholder="Conte um pouco sobre seu projeto..."
              onPaste={(evento) => {
                // Impede a colagem de HTML no editor.
                evento.preventDefault();

                const texto = evento.clipboardData.getData("text/plain");

                document.execCommand("insertText", false, texto);
              }}
            ></div>

            {/* Upload será integrado na próxima fase. */}
            <div
              id="areaDropDescricao"
              className="area-drop-descricao relative"
              style={{ opacity: 0.6 }}
              aria-disabled="true"
            >
              <FontAwesomeIcon icon={faCloudArrowUp} />

              <p>Arraste imagens ou PDFs aqui</p>

              <span>Upload disponível em breve</span>

              <input
                type="file"
                id="arquivosDescricao"
                accept="image/*,.pdf"
                multiple
                disabled
                className="w-full h-full absolute left-0 top-0 opacity-0"
              />
            </div>
          </div>

          {/* Tecnologias utilizadas. */}
          <input
            type="text"
            id="tecnologias"
            name="tecnologias"
            placeholder="Tecnologias utilizadas: HTML, CSS, JavaScript, React..."
            value={dados.tecnologias}
            onChange={atualizarCampo}
            maxLength={3000}
            disabled={carregando}
          />

          {/* Seleção da pasta do projeto. */}
          <div className="upload" style={{ opacity: 0.6 }}>
            <label className="drop-area">
              <FontAwesomeIcon icon={faFolderOpen} />

              <h3>Arraste a pasta do projeto</h3>

              <p>Disponível em breve</p>

              <input
                type="file"
                id="pastaProjeto"
                webkitdirectory=""
                multiple
                hidden
                disabled
              />
            </label>
          </div>

          <div id="listaArquivos" className="lista-arquivos">
            Upload de arquivos ainda não integrado.
          </div>

          {/* Barra de anexos. */}
          <div className="barra-anexos">
            <button
              type="button"
              id="btnImagem"
              title="Upload de imagens em breve"
              disabled
            >
              <FontAwesomeIcon icon={faImage} size="2x" />
            </button>

            <button
              type="button"
              id="btnVideo"
              title="Upload de vídeos em breve"
              disabled
            >
              <FontAwesomeIcon icon={faVideo} size="2x" />
            </button>

            <button
              type="button"
              id="btnPdf"
              title="Upload de PDFs em breve"
              disabled
            >
              <FontAwesomeIcon icon={faFile} size="2x" />
            </button>

            <button
              type="button"
              id="btnGithub"
              title="Adicionar GitHub"
              disabled={carregando}
              onClick={() => githubRef.current?.focus()}
            >
              <FontAwesomeIcon icon={faGithub} size="2x" />
            </button>

            <button
              type="button"
              id="btnLink"
              title="Adicionar link"
              disabled={carregando}
              onClick={() => demoRef.current?.focus()}
            >
              <FontAwesomeIcon icon={faLink} size="2x" />
            </button>
          </div>

          {/* Espaço reservado para os anexos. */}
          <div id="anexos" className="anexos"></div>

          {/* Links externos do projeto. */}
          <div className="links">
            <input
              ref={githubRef}
              type="url"
              id="github"
              name="github"
              placeholder="Link do GitHub"
              value={dados.github}
              onChange={atualizarCampo}
              maxLength={500}
              disabled={carregando}
            />

            <input
              ref={demoRef}
              type="url"
              id="demo"
              name="demo"
              placeholder="Link da Demonstração"
              value={dados.demo}
              onChange={atualizarCampo}
              maxLength={500}
              disabled={carregando}
            />
          </div>

          {/* Mensagens de sucesso ou erro. */}
          {mensagem && (
            <div
              role={sucesso ? "status" : "alert"}
              style={{
                padding: "14px",
                margin: "15px 0",
                borderRadius: "8px",
                textAlign: "center",
                fontWeight: "600",
                backgroundColor: sucesso ? "#dcfce7" : "#fee2e2",
                color: sucesso ? "#166534" : "#991b1b",
              }}
            >
              {mensagem}
            </div>
          )}

          {/* Botões do formulário. */}
          <footer className="acoes">
            <button
              type="button"
              className="cancelar"
              onClick={cancelarPublicacao}
              disabled={carregando}
            >
              Cancelar
            </button>

            <button type="submit" className="publicar" disabled={carregando}>
              <FontAwesomeIcon icon={faUpload} />

              {carregando ? "Publicando..." : "Enviar Projeto"}
            </button>
          </footer>
        </form>
      </div>
    </div>
  );
}
