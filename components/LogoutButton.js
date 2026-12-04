"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";

export default function LogoutButton() {
  const router = useRouter();
  const [carregando, setCarregando] = useState(false);
  const [mensagem, setMensagem] = useState("");

  async function sair() {
    if (carregando) return;

    setCarregando(true);
    setMensagem("");

    try {
      const resposta = await fetch("/api/auth/logout", {
        method: "POST",
      });

      if (!resposta.ok) {
        setMensagem("Não foi possível sair.");
        return;
      }

      router.replace("/entrada");
      router.refresh();
    } catch (erro) {
      console.error("Erro ao sair:", erro);
      setMensagem("Erro ao conectar ao servidor.");
    } finally {
      setCarregando(false);
    }
  }

  return (
    <div>
      <button
        type="button"
        onClick={sair}
        disabled={carregando}
        className="menu-item cursor-pointer w-full text-left"
      >
        {carregando ? "Saindo..." : "Sair da conta"}
      </button>

      {mensagem && <p role="alert">{mensagem}</p>}
    </div>
  );
}
