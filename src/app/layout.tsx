import type { ReactNode } from 'react';
import './globals.css';

export const metadata = {
  title: 'Nourish Dashboard',
  description: 'Context-aware nutritional ecosystem',
};

export default function RootLayout({
  children,
}: {
  children: ReactNode;
}) {
  return (
    <html lang="en">
      <body className="antialiased text-text bg-background min-h-screen">
        {children}
      </body>
    </html>
  );
}
