import type { Metadata } from 'next';
import { Archivo, JetBrains_Mono } from 'next/font/google';
// @ts-expect-error CSS side-effect imports are handled by Next.js.
import './globals.css';
import { Analytics } from '@vercel/analytics/next';

const archivo = Archivo({
  variable: '--font-archivo',
  subsets: ['latin'],
  axes: ['wdth'],
  display: 'swap',
});

const jetbrainsMono = JetBrains_Mono({
  variable: '--font-jetbrains-mono',
  subsets: ['latin'],
  weight: ['400', '500'],
  display: 'swap',
});

export const metadata: Metadata = {
  title: 'Keanu Aloua',
  description:
    'My portfolio showcasing frontend, backend, and embedded systems work.',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${archivo.variable} ${jetbrainsMono.variable} font-sans antialiased`}
      >
        <main>{children}</main>
        <Analytics />
      </body>
    </html>
  );
}
