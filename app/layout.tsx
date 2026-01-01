import type { ReactNode } from 'react';
import type { Metadata } from 'next';
import { Providers } from './providers';
import { VlibeOverridesScript } from '@/components/VlibeOverridesScript';
import { initializeDatabase } from '@/lib/db-setup';
import '@/lib/vlibe-edit-mode';
import './globals.css';

// Initialize database on server start (runs once)
if (typeof window === 'undefined') {
  initializeDatabase().catch(console.error);
}

export const metadata: Metadata = {
  title: 'ATELIER — Architecture & Design',
  description: 'Contemporary architecture firm specializing in minimal, modern design',
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <head>
        <VlibeOverridesScript />
      </head>
      <body className="antialiased">
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
