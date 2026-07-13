"use client";

import { FormEvent, useEffect, useState, useTransition } from "react";
import Link from "next/link";
import { toast } from "sonner";
import { getApiUrl } from "@/lib/api-base-url";
import { getApiErrorMessage, readApiResponse } from "@/lib/api-response";
import { FooterUiContent } from "@/types/portfolio";
import styles from "./portfolio.module.css";

interface HeaderProps {
  currentPath: string;
  homeLabel: string;
  brandCaption: string;
  ctaLabel: string;
  drawerFormUi: FooterUiContent;
}

export function Header({ currentPath, homeLabel, brandCaption, ctaLabel, drawerFormUi }: HeaderProps) {
  const [isDrawerOpen, setIsDrawerOpen] = useState(false);
  const [isDrawerFormOpen, setIsDrawerFormOpen] = useState(false);
  const [isPending, startTransition] = useTransition();
  const [form, setForm] = useState({
    name: "",
    email: "",
    message: ""
  });
  const navItems = [
    { label: homeLabel, href: "/" },
    { label: "Projects", href: "/projects" },
    { label: "Experience", href: "/#experience" },
    { label: "Contact", href: "/contact" }
  ];

  useEffect(() => {
    if (!isDrawerOpen) {
      document.body.style.removeProperty("overflow");
      setIsDrawerFormOpen(false);
      return;
    }

    document.body.style.overflow = "hidden";

    return () => {
      document.body.style.removeProperty("overflow");
    };
  }, [isDrawerOpen]);

  function closeDrawer() {
    setIsDrawerOpen(false);
    setIsDrawerFormOpen(false);
  }

  function handleDrawerSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    startTransition(async () => {
      try {
        const response = await fetch(getApiUrl("/api/contact-query"), {
          method: "POST",
          headers: {
            "Content-Type": "application/json"
          },
          body: JSON.stringify(form)
        });

        const payload = await readApiResponse<{ message?: string }>(
          response,
          "Unable to submit your query right now."
        );

        if (!response.ok) {
          throw new Error(payload.message || "Unable to submit your query right now.");
        }

        setForm({
          name: "",
          email: "",
          message: ""
        });
        closeDrawer();
        toast.success(payload.message || "Query submitted successfully.");
      } catch (error) {
        toast.error(getApiErrorMessage(error, "Unable to submit your query right now."));
      }
    });
  }

  return (
    <>
      <header className={styles.header}>
        <div className={styles.headerInner}>
          <div className={styles.brandBlock}>
            <Link className={styles.brandLogo} href="/" aria-label="Home">
              <svg
                width="36"
                height="36"
                viewBox="0 0 40 40"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                <rect
                  width="40"
                  height="40"
                  rx="10"
                  fill="var(--tag-bg)"
                  stroke="var(--card-border)"
                  strokeWidth="1"
                />
                <path
                  d="M26 13.5H18C15.2 13.5 13.5 15.2 13.5 18C13.5 20.8 15.2 22 18 22H22C24.8 22 26.5 23.2 26.5 26C26.5 28.8 24.8 30.5 22 30.5H14"
                  stroke="var(--ink-strong)"
                  strokeWidth="3.2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </Link>
          </div>

          <nav className={styles.nav} aria-label="Primary">
            {navItems.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className={currentPath === item.href ? styles.navLinkActive : styles.navLink}
              >
                {item.label}
              </Link>
            ))}
          </nav>

          <Link className={styles.headerCta} href="/contact">
            {ctaLabel}
          </Link>

          <button
            type="button"
            className={styles.mobileMenuButton}
            aria-expanded={isDrawerOpen}
            aria-controls="mobile-navigation"
            aria-label={isDrawerOpen ? "Close navigation menu" : "Open navigation menu"}
            onClick={() => setIsDrawerOpen((current) => !current)}
          >
            <span className={styles.mobileMenuIcon} aria-hidden="true">
              <span className={isDrawerOpen ? styles.mobileMenuLineOpenTop : styles.mobileMenuLine} />
              <span className={isDrawerOpen ? styles.mobileMenuLineHidden : styles.mobileMenuLine} />
              <span className={isDrawerOpen ? styles.mobileMenuLineOpenBottom : styles.mobileMenuLine} />
            </span>
          </button>
        </div>
      </header>

      <div
        className={isDrawerOpen ? styles.mobileDrawerBackdropActive : styles.mobileDrawerBackdrop}
        onClick={closeDrawer}
        aria-hidden={!isDrawerOpen}
      />

      <aside
        id="mobile-navigation"
        className={isDrawerOpen ? styles.mobileDrawerOpen : styles.mobileDrawer}
        aria-hidden={!isDrawerOpen}
      >
        <div className={styles.mobileDrawerHeader}>
          <div className={styles.mobileDrawerBrand}>
            <strong>Surjayan Jati</strong>
            <span>{brandCaption}</span>
          </div>

          <button
            type="button"
            className={styles.mobileDrawerClose}
            aria-label="Close navigation menu"
            onClick={closeDrawer}
          >
            Close
          </button>
        </div>

        <nav className={styles.mobileDrawerNav} aria-label="Mobile primary">
          {navItems.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className={currentPath === item.href ? styles.mobileDrawerLinkActive : styles.mobileDrawerLink}
              onClick={closeDrawer}
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <button
          type="button"
          className={styles.mobileDrawerCta}
          onClick={() => setIsDrawerFormOpen((current) => !current)}
        >
          {ctaLabel}
        </button>

        {isDrawerFormOpen ? (
          <form className={styles.mobileDrawerForm} onSubmit={handleDrawerSubmit}>
            <div className={styles.mobileDrawerFormHeader}>
              <h3>{drawerFormUi.formTitle}</h3>
              <p>{drawerFormUi.formDescription}</p>
            </div>

            <label className={styles.footerField}>
              <span>{drawerFormUi.nameLabel}</span>
              <input
                value={form.name}
                onChange={(event) => setForm((current) => ({ ...current, name: event.target.value }))}
                placeholder={drawerFormUi.namePlaceholder}
                name="name"
                autoComplete="name"
              />
            </label>

            <label className={styles.footerField}>
              <span>{drawerFormUi.emailLabel}</span>
              <input
                type="email"
                value={form.email}
                onChange={(event) => setForm((current) => ({ ...current, email: event.target.value }))}
                placeholder={drawerFormUi.emailPlaceholder}
                name="email"
                autoComplete="email"
              />
            </label>

            <label className={styles.footerField}>
              <span>{drawerFormUi.queryLabel}</span>
              <textarea
                value={form.message}
                onChange={(event) => setForm((current) => ({ ...current, message: event.target.value }))}
                placeholder={drawerFormUi.queryPlaceholder}
                name="message"
                rows={4}
              />
            </label>

            <button className={styles.mobileDrawerSubmit} type="submit" disabled={isPending}>
              {isPending ? drawerFormUi.submittingLabel : drawerFormUi.submitLabel}
            </button>
          </form>
        ) : null}
      </aside>
    </>
  );
}
