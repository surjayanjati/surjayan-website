import type { Metadata } from "next";
import { ToastProvider } from "@/components/ToastProvider";
import { ThemeToggle } from "@/components/ThemeToggle";
import { ScrollReveal } from "@/components/ScrollReveal";
import "./globals.css";

export const metadata: Metadata = {
  title: {
    default: "Surjayan Jati | Software Developer",
    template: "%s | Surjayan Jati"
  },
  description:
    "Modern multi-page portfolio for Surjayan Jati featuring detailed project pages, experience, skills, and contact information."
};

const themeInitScript = `
(function() {
  try {
    var t = localStorage.getItem('theme');
    var isDark = t === 'dark' || !t;
    if (isDark) {
      document.documentElement.setAttribute('data-theme', 'dark');
    } else {
      document.documentElement.setAttribute('data-theme', 'light');
    }
  } catch(e) {}
})();
`;

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeInitScript }} />
      </head>
      <body>
        {children}
        <ScrollReveal />
        <ThemeToggle />
        <ToastProvider />
      </body>
    </html>
  );
}
