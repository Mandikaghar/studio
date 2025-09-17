import type { Metadata } from 'next';
import './globals.css';
import { Toaster } from '@/components/ui/toaster';
import { OrderProvider } from '@/context/order-context';
import { AuthProvider } from '@/context/auth-context';

export const metadata: Metadata = {
  title: 'Waah! POS Lite',
  description: 'POS system for Waah! Mandi Ka Ghar',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Literata:ital,opsz,wght@0,6..72,200..900;1,6..72,200..900&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="font-body antialiased">
        <AuthProvider>
          <OrderProvider>
            {children}
            <Toaster />
          </OrderProvider>
        </AuthProvider>
      </body>
    </html>
  );
}
