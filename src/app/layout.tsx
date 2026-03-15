import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Transcribe - Transcreva videos com IA localmente",
  description:
    "App desktop gratuito para transcrever videos usando Whisper. Tudo roda na sua maquina, sem enviar dados para nuvem. Linux, Windows e macOS.",
  keywords: ["transcribe", "whisper", "video", "audio", "transcription", "AI", "local", "desktop"],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="pt-BR" className="dark scroll-smooth">
      <body className={`${inter.variable} font-sans antialiased bg-[#09090b] text-white`}>
        {children}
      </body>
    </html>
  );
}
