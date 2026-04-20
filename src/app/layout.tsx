import type { Metadata } from "next";
import { Open_Sans } from "next/font/google";

import "./globals.css";

const openSans = Open_Sans({
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Golf Meet | Ricerca di Mercato",
  description:
    "Questionario anonimo Golf Meet per validare bisogni, funzionalita desiderate e modello di business.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="it">
      <body className={`${openSans.className} antialiased`}>{children}</body>
    </html>
  );
}
