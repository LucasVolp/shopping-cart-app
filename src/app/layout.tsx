import type { Metadata } from 'next';
import './globals.css';
import AntdProvider from '@/components/layout/AntdProvider';
import { AuthProvider } from '@/context/AuthContext';
import { CartProvider } from '@/context/CartContext';

export const metadata: Metadata = {
  title: 'Shopping Cart',
  description: 'Aplicação de carrinho de compras',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="pt-BR" className="h-full">
      <body className="min-h-full flex flex-col bg-gray-50">
        <AntdProvider>
          <AuthProvider>
            <CartProvider>{children}</CartProvider>
          </AuthProvider>
        </AntdProvider>
      </body>
    </html>
  );
}
