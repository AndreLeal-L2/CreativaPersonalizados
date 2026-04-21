import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Criativa Personalizados | Papelaria Artesanal",
  description:
    "Agendas, canecas e mimos personalizados feitos à mão com amor. Criativa Personalizados transforma momentos especiais em memórias únicas.",
  keywords: "papelaria personalizada, agendas, canecas, mimos, artesanal",
  icons: {
    icon: "/images/1%C2%BA%20Logo%20Criativa.png",
    shortcut: "/images/1%C2%BA%20Logo%20Criativa.png",
    apple: "/images/1%C2%BA%20Logo%20Criativa.png",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="pt-BR">
      <body className="antialiased">{children}</body>
    </html>
  );
}
