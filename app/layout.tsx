import type { Metadata } from 'next';
import './globals.css';
import Providers from './providers';

export const metadata: Metadata = { title: 'MAISON AURA — The art of becoming', description: 'An editorial fragrance study by MAISON AURA.' };

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body><Providers>{children}</Providers></body></html>;
}
