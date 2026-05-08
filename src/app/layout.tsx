import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import './globals.css';

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
  display: 'swap',
});

export const metadata: Metadata = {
  title: 'PitchForge — Feche mais clientes com IA',
  description:
    'Analise sites de prospects em segundos. Receba diagnóstico, oportunidades comerciais e mensagem pronta para WhatsApp.',
  keywords: ['análise de sites', 'freelancer', 'pitch comercial', 'IA', 'prospecção'],
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="pt-BR" className={inter.variable}>
      <body>{children}</body>
    </html>
  );
}
