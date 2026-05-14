import type { Metadata } from "next";
import { ToastProvider } from "@/components/ToastProvider";
import "./globals.css";

export const metadata: Metadata = {
  title: {
    default: "Surjayan Jati | Software Developer",
    template: "%s | Surjayan Jati"
  },
  description:
    "Modern multi-page portfolio for Surjayan Jati featuring detailed project pages, experience, skills, and contact information."
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>
        {children}
        <ToastProvider />
      </body>
    </html>
  );
}
