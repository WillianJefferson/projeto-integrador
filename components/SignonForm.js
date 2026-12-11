"use client";

import {
  faEnvelope,
  faLock,
  faUser,
  faUserPlus,
} from "@fortawesome/free-solid-svg-icons";

import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";

import PageH4 from "./PageH4";
import PageH2 from "./PageH2";
import PageP from "./PageP";

// Configuração dos campos do formulário.
const formInputs = [
  {
    name: "Nome completo",
    campo: "nome",
    type: "text",
    required: true,
    autoComplete: "name",
    placeholder: "Digite seu nome completo",
    icon: (
      <FontAwesomeIcon icon={faUser} size="2x" className="text-(--bgColor4)" />
    ),
  },
  {
    name: "E-mail",
    campo: "email",
    type: "email",
    required: true,
    autoComplete: "email",
    placeholder: "Digite seu e-mail institucional ou pessoal",
    icon: (
      <FontAwesomeIcon
        icon={faEnvelope}
        size="2x"
        className="text-(--bgColor4)"
      />
    ),
  },
  {
    name: "Senha",
    campo: "senha",
    type: "password",
    required: true,
    autoComplete: "new-password",
    placeholder: "Digite uma senha (mínimo 8 caracteres)",
    icon: (
      <FontAwesomeIcon icon={faLock} size="2x" className="text-(--bgColor4)" />
    ),
  },
  {
    name: "Confirmar Senha",
    campo: "confirmarSenha",
    type: "password",
    required: true,
    autoComplete: "new-password",
    placeholder: "Repita sua senha",
    icon: (
      <FontAwesomeIcon icon={faLock} size="2x" className="text-(--bgColor4)" />
    ),
  },
];

export default function SignonForm() {
  const router = useRouter();

  // Armazena os dados preenchidos pelo usuário.
  const [dados, setDados] = useState({
    nome: "",
    email: "",
    senha: "",
    confirmarSenha: "",
  });

  // Controla o estado do formulário.
  const [carregando, setCarregando] = useState(false);
  const [mensagem, setMensagem] = useState("");
  const [sucesso, setSucesso] = useState(false);

  // Atualiza os campos do formulário.
  function atualizarCampo(evento) {
    const { name, value } = evento.target;

    setDados((anterior) => ({
      ...anterior,
      [name]: value,
    }));
  }

  // Envia os dados para a API de cadastro.
  async function cadastrar(evento) {
    evento.preventDefault();

    if (carregando) return;

    setMensagem("");
    setSucesso(false);

    if (dados.senha !== dados.confirmarSenha) {
      setMensagem("As senhas não coincidem.");
      return;
    }

    setCarregando(true);

    try {
      const resposta = await fetch("/api/auth/cadastro", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(dados),
      });

      const resultado = await resposta.json();

      if (!resposta.ok) {
        setMensagem(resultado.mensagem);
        return;
      }

      setSucesso(true);
      setMensagem(resultado.mensagem);

      // Redireciona para a página de login.
      router.push("/entrada");
    } catch (erro) {
      console.error("Erro no cadastro:", erro);

      setMensagem("Não foi possível conectar ao servidor.");
    } finally {
      setCarregando(false);
    }
  }

  return (
    <form
      className="flex flex-col items-center gap-5 w-150 h-max p-10 bg-(--bgColor1) rounded-2xl shadow-b z-100"
      onSubmit={cadastrar}
    >
      <div className="flex gap-4 w-full">
        <div className="flex items-center justify-center w-16 min-w-16 h-16 bg-(--colorA3) rounded-md text-(--colorA1)">
          <FontAwesomeIcon icon={faUserPlus} size="2x" />
        </div>

        <div>
          <PageH2>Cadastro</PageH2>
          <PageP>Crie sua conta aqui</PageP>
        </div>
      </div>

      <div className="flex flex-col gap-3 w-full">
        {formInputs.map((input) => {
          return (
            <div key={input.name} className="flex flex-col gap-1">
              <PageH4>
                {input.name}{" "}
                <span className="text-(--colorA1)">
                  {input.required ? "*" : ""}
                </span>
              </PageH4>

              <div className="flex items-center justify-center gap-2 p-3 border-2 border-(--bgColor3) rounded-xl">
                {input.icon}

                <input
                  className="w-full h-full text-xl text-(--txtColor2) placeholder:text-(--bgColor4)"
                  name={input.campo}
                  type={input.type}
                  aria-label={input.name}
                  autoComplete={input.autoComplete}
                  placeholder={input.placeholder}
                  required={input.required}
                  value={dados[input.campo]}
                  onChange={atualizarCampo}
                  minLength={input.type === "password" ? 8 : undefined}
                  disabled={carregando}
                />
              </div>
            </div>
          );
        })}
      </div>

      {/* Exibe mensagens retornadas pela API. */}
      {mensagem && (
        <div
          role={sucesso ? "status" : "alert"}
          className={`w-full p-3 rounded-xl text-center ${
            sucesso ? "bg-green-100 text-green-700" : "bg-red-100 text-red-700"
          }`}
        >
          {mensagem}
        </div>
      )}

      <div className="flex flex-col items-center justify-center gap-2 w-full">
        <button
          type="submit"
          disabled={carregando}
          className="flex items-center justify-center gap-2 w-full h-14 button-gradient rounded-xl text-xl cursor-pointer disabled:opacity-50"
        >
          <FontAwesomeIcon icon={faUserPlus} />

          {carregando ? "Cadastrando..." : "Criar conta"}
        </button>

        <Link
          href={"/entrada"}
          className="w-max text-(--linkColor) font-bold text-center border-b-2"
        >
          Já tem conta? Clique aqui
        </Link>
      </div>
    </form>
  );
}
