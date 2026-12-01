import type { Metadata, Viewport } from 'next';
import { Big_Shoulders, Archivo } from 'next/font/google';
import { ACADEMIA_DATA } from '@/data/academia';
import { JsonLd } from '@/components/seo/JsonLd';
import { MotionRoot } from '@/components/MotionPrimitives';
import './globals.css';

const bigShoulders = Big_Shoulders({
  subsets: ['latin'],
  weight: ['700', '800', '900'],
  variable: '--font-display',
  display: 'swap',
  adjustFontFallback: false,
});

const archivo = Archivo({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-sans',
  display: 'swap',
});

const { marca, endereco } = ACADEMIA_DATA;

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  maximumScale: 5,
  themeColor: '#131316',
};

export const metadata: Metadata = {
  metadataBase: new URL(
    process.env.NEXT_PUBLIC_SITE_URL ?? 'https://academiamoviment.com.br'
  ),
  title: `${marca.nome} | ${marca.assinatura} em Santo Antônio do Descoberto - GO`,
  description:
    'Academia MVT Moviment no Centro de Santo Antônio do Descoberto - GO (Lt 10). Musculação LionPRO, área cardio Matrix, acompanhamento profissional e planos anuais a partir de R$ 89,99/mês.',
  keywords: [
    'Academia MVT Moviment',
    'Academia Moviment Santo Antônio do Descoberto',
    'Academia Centro Santo Antônio do Descoberto',
    'Musculação LionPRO',
    'Cardio Matrix',
    'Wellhub Santo Antônio do Descoberto',
    'Aula experimental grátis academia',
  ],
  openGraph: {
    type: 'website',
    locale: 'pt_BR',
    title: `${marca.nome} | Seu Movimento. Sua Evolução.`,
    description: `${endereco.completo}. Equipamentos Matrix e LionPRO, aula experimental grátis e planos a partir de R$ 89,99/mês.`,
    images: [
      {
        url: '/images/salao-moviment.jpg',
        width: 1440,
        height: 1080,
        alt: 'Salão principal da Academia MVT Moviment',
      },
    ],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="pt-BR"
      className={`${bigShoulders.variable} ${archivo.variable}`}
    >
      <body
        id="topo"
        className="font-sans antialiased selection:bg-crimson selection:text-ink-light"
      >
        <JsonLd />
        <MotionRoot>{children}</MotionRoot>
      </body>
    </html>
  );
}
