"use client";

import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import PageH2 from "./PageH2";
import PageP from "./PageP";
import PageH4 from "./PageH4";
import Link from "next/link";

import {
  faEnvelope,
  faLock,
  faRightToBracket,
  faUserPlus,
} from "@fortawesome/free-solid-svg-icons";

import { useRouter } from "next/navigation";
import { useState } from "react";

// Configuração dos campos.
const formInputs = [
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
    autoComplete: "current-password",
    placeholder: "Digite sua senha",
    icon: (
      <FontAwesomeIcon icon={faLock} size="2x" className="text-(--bgColor4)" />
    ),
  },
];

export default function LoginForm() {
  const router = useRouter();

  const [dados, setDados] = useState({
    email: "",
    senha: "",
  });

  const [mensagem, setMensagem] = useState("");
  const [carregando, setCarregando] = useState(false);

  // Atualiza os campos.
  function atualizarCampo(evento) {
    const { name, value } = evento.target;

    setDados((anterior) => ({
      ...anterior,
      [name]: value,
    }));
  }

  // Envia os dados para a API.
  async function entrar(evento) {
    evento.preventDefault();

    if (carregando) return;

    setMensagem("");
    setCarregando(true);

    try {
      const resposta = await fetch("/api/auth/login", {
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

      router.replace("/projetos");
      router.refresh();
    } catch (erro) {
      console.error("Erro no login:", erro);

      setMensagem("Não foi possível conectar ao servidor.");
    } finally {
      setCarregando(false);
    }
  }

  return (
    <form
      className="flex flex-col items-center gap-10 w-150 h-max p-10 bg-(--bgColor1) rounded-2xl shadow-b z-100"
      onSubmit={entrar}
    >
      <div className="flex gap-4 w-full">
        <div className="flex items-center justify-center w-16 min-w-16 h-16 bg-(--colorA3) rounded-md text-(--colorA1)">
          <FontAwesomeIcon icon={faRightToBracket} size="2x" />
        </div>

        <div>
          <PageH2>Entrada</PageH2>
          <PageP>Acesse sua conta aqui</PageP>
        </div>
      </div>

      <div className="flex flex-col gap-4 w-full">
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
                  placeholder={input.placeholder}
                  autoComplete={input.autoComplete}
                  required={input.required}
                  value={dados[input.campo]}
                  onChange={atualizarCampo}
                  disabled={carregando}
                />
              </div>
            </div>
          );
        })}
      </div>

      {/* Exibe mensagens de erro. */}
      {mensagem && (
        <div
          role="alert"
          className="w-full p-3 rounded-xl text-center bg-red-100 text-red-700"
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

          {carregando ? "Entrando..." : "Entrar"}
        </button>

        <Link
          href={"/cadastro"}
          className="w-max text-(--linkColor) font-bold text-center border-b-2"
        >
          Não tem conta? Clique aqui
        </Link>
      </div>
    </form>
  );
}
