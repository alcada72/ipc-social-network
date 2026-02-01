import type { Metadata } from "next";
import "./globals.css";
import Providers from "./providers";

export const metadata: Metadata = {
  title: "I.P.C",
  description:
    "Conectando pessoas com conteúdo autêntico, histórias inspiradoras e conversas que importam. Uma rede social feita para quem valoriza expressão, comunidade e impacto positivo.",
  icons: {
    icon: "/favicon.png",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="pt" suppressHydrationWarning>
      <body >
        <Providers>
          {children}
        </Providers>
        </body>
    </html>
  );
}
