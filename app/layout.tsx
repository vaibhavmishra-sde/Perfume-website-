import type { Metadata } from 'next';
import './globals.css';
import Providers from './providers';

export const metadata: Metadata = { metadataBase: new URL(process.env.NEXTAUTH_URL ?? 'http://localhost:3000'), title: { default: 'MAISON AURA — The art of becoming', template: '%s — MAISON AURA' }, description: 'An editorial fragrance study and fictional luxury perfume collection by MAISON AURA.', keywords: ['luxury perfume', 'fragrance', 'Maison Aura'], openGraph: { title: 'MAISON AURA — The art of becoming', description: 'An editorial fragrance study by MAISON AURA.', type: 'website' }, robots: { index: true, follow: true } };

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body><Providers>{children}</Providers></body></html>;
}
