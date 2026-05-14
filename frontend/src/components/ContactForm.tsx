"use client";

import { FormEvent, useState, useTransition } from "react";
import { toast } from "sonner";
import { FooterUiContent } from "@/types/portfolio";
import styles from "./portfolio.module.css";

interface ContactFormProps {
  ui: FooterUiContent;
  className?: string;
}

const API_URL = process.env.NEXT_PUBLIC_API_URL ?? "";

export function ContactForm({ ui, className }: ContactFormProps) {
  const [isPending, startTransition] = useTransition();
  const [form, setForm] = useState({
    name: "",
    email: "",
    message: ""
  });

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    startTransition(async () => {
      try {
        const response = await fetch(`${API_URL}/api/contact-query`, {
          method: "POST",
          headers: {
            "Content-Type": "application/json"
          },
          body: JSON.stringify(form)
        });

        const payload = (await response.json()) as { message?: string };

        if (!response.ok) {
          throw new Error(payload.message || "Unable to submit your query right now.");
        }

        setForm({
          name: "",
          email: "",
          message: ""
        });
        toast.success(payload.message || "Query submitted successfully.");
      } catch (error) {
        toast.error(error instanceof Error ? error.message : "Unable to submit your query right now.");
      }
    });
  }

  return (
    <form
      className={[styles.footerForm, className].filter(Boolean).join(" ")}
      onSubmit={handleSubmit}
    >
      <div className={styles.footerFormHeader}>
        <h3>{ui.formTitle}</h3>
        <p>{ui.formDescription}</p>
      </div>

      <label className={styles.footerField}>
        <span>{ui.nameLabel}</span>
        <input
          value={form.name}
          onChange={(event) => setForm((current) => ({ ...current, name: event.target.value }))}
          placeholder={ui.namePlaceholder}
          name="name"
          autoComplete="name"
        />
      </label>

      <label className={styles.footerField}>
        <span>{ui.emailLabel}</span>
        <input
          type="email"
          value={form.email}
          onChange={(event) => setForm((current) => ({ ...current, email: event.target.value }))}
          placeholder={ui.emailPlaceholder}
          name="email"
          autoComplete="email"
        />
      </label>

      <label className={styles.footerField}>
        <span>{ui.queryLabel}</span>
        <textarea
          value={form.message}
          onChange={(event) => setForm((current) => ({ ...current, message: event.target.value }))}
          placeholder={ui.queryPlaceholder}
          name="message"
          rows={5}
        />
      </label>

      <button className={styles.footerSubmit} type="submit" disabled={isPending}>
        {isPending ? ui.submittingLabel : ui.submitLabel}
      </button>
    </form>
  );
}
