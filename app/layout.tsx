import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = { title: 'MAISON AURA — The art of becoming', description: 'An editorial fragrance study by MAISON AURA.' };

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body>{children}</body></html>;
}
