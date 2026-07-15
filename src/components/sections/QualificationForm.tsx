"use client";

import { type FormEvent, useState } from "react";
import { createBriefingMessage, createWhatsAppUrl } from "@/lib/whatsapp";
import styles from "./QualificationForm.module.css";

type QualificationFormProps = {
  mode?: "compact" | "full";
};

export function QualificationForm({ mode = "compact" }: QualificationFormProps) {
  const [error, setError] = useState("");
  const isFull = mode === "full";

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setError("");

    const formData = new FormData(event.currentTarget);
    const fields = Object.fromEntries(
      Array.from(formData.entries()).map(([key, value]) => [key, String(value)]),
    );

    if (!fields.Nome || !fields.WhatsApp || !fields.Desafio) {
      setError("Preencha nome, WhatsApp e principal desafio.");
      return;
    }

    const message = createBriefingMessage(fields);
    window.open(createWhatsAppUrl({ message }), "_blank", "noopener,noreferrer");
  };

  return (
    <form className={styles.form} onSubmit={handleSubmit}>
      <div className={styles.grid}>
        <label>
          <span>Nome</span>
          <input name="Nome" autoComplete="name" required />
        </label>
        <label>
          <span>Empresa</span>
          <input name="Empresa" autoComplete="organization" />
        </label>
        {isFull && (
          <>
            <label>
              <span>Segmento</span>
              <input name="Segmento" />
            </label>
            <label>
              <span>Cidade</span>
              <input name="Cidade" autoComplete="address-level2" />
            </label>
            <label>
              <span>Site ou Instagram</span>
              <input name="Site ou Instagram" inputMode="url" />
            </label>
          </>
        )}
        <label className={styles.wide}>
          <span>Principal desafio</span>
          <textarea name="Desafio" rows={isFull ? 4 : 3} required />
        </label>
        <label>
          <span>Serviço de interesse</span>
          <select name="Serviço">
            <option value="">Selecionar</option>
            <option>Estratégia e posicionamento</option>
            <option>Performance e criativos</option>
            <option>Website ou landing page</option>
            <option>Não sei ainda</option>
          </select>
        </label>
        {isFull && (
          <>
            <label>
              <span>Investimento estimado</span>
              <select name="Investimento">
                <option value="">Selecionar</option>
                <option>Em definição</option>
                <option>Até R$ 3 mil/mês</option>
                <option>R$ 3 mil a R$ 8 mil/mês</option>
                <option>Acima de R$ 8 mil/mês</option>
              </select>
            </label>
            <label>
              <span>Prazo</span>
              <select name="Prazo">
                <option value="">Selecionar</option>
                <option>Agora</option>
                <option>Próximos 30 dias</option>
                <option>Próximos 90 dias</option>
              </select>
            </label>
          </>
        )}
        <label>
          <span>WhatsApp</span>
          <input name="WhatsApp" autoComplete="tel" inputMode="tel" required />
        </label>
      </div>

      <div className={styles.footer}>
        <p>
          Ao enviar, você será direcionado ao WhatsApp com a mensagem estruturada.
        </p>
        <button type="submit">Enviar briefing</button>
      </div>

      {error && <p className={styles.error}>{error}</p>}
    </form>
  );
}
