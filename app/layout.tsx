import './globals.css';
import type { Metadata } from 'next';
import type { ReactNode } from 'react';

export const metadata: Metadata = {
  title: 'NovaAI Builder',
  description: 'Premium AI App Builder & Website Builder SaaS for modern teams.',
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className="min-h-screen bg-bg text-white antialiased">{children}</body>
    </html>
  );
}
