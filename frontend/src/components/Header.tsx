import Link from "next/link";
import styles from "./portfolio.module.css";

interface HeaderProps {
  currentPath: string;
  homeLabel: string;
  brandCaption: string;
  ctaLabel: string;
}

export function Header({ currentPath, homeLabel, brandCaption, ctaLabel }: HeaderProps) {
  const navItems = [
    { label: homeLabel, href: "/" },
    { label: "Projects", href: "/projects" },
    { label: "Experience", href: "/#experience" },
    { label: "Contact", href: "/contact" }
  ];

  return (
    <header className={styles.header}>
      <div className={styles.headerInner}>
        <div className={styles.brandBlock}>
          <Link className={styles.brand} href="/">
            Surjayan Jati
          </Link>
          <span className={styles.brandCaption}>{brandCaption}</span>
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
      </div>
    </header>
  );
}
