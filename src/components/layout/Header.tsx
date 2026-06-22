'use client';

import { useRef } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { Dropdown } from 'antd';
import { UserOutlined, LogoutOutlined, OrderedListOutlined } from '@ant-design/icons';
import { useAuth } from '@/context/AuthContext';
import { useCart } from '@/context/CartContext';
import { formatCurrency } from '@/lib/formatters';

export default function Header() {
  const { user, isAuthenticated, logout } = useAuth();
  const { totalItems, totalPrice } = useCart();
  const router = useRouter();
  const inputRef = useRef<HTMLInputElement>(null);

  const handleSearch = (e: { preventDefault(): void }) => {
    e.preventDefault();
    const q = inputRef.current?.value?.trim() ?? '';
    router.push(q ? `/?search=${encodeURIComponent(q)}` : '/');
  };

  const handleLogout = () => {
    logout();
    router.push('/login');
  };

  const userMenu = {
    items: [
      { key: 'profile', icon: <UserOutlined />, label: <Link href="/profile">Meu Perfil</Link> },
      { key: 'orders', icon: <OrderedListOutlined />, label: <Link href="/orders">Meus Pedidos</Link> },
      { type: 'divider' as const },
      { key: 'logout', icon: <LogoutOutlined />, label: 'Sair', danger: true, onClick: handleLogout },
    ],
  };

  return (
    <header className="bg-white border-b border-gray-200 sticky top-0 z-50">
      <div className="max-w-6xl mx-auto px-4 h-16 flex items-center gap-4">
        {/* Search */}
        <form onSubmit={handleSearch} className="flex-1">
          <div className="relative">
            <span className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <circle cx="11" cy="11" r="8" /><path d="m21 21-4.35-4.35" />
              </svg>
            </span>
            <input
              ref={inputRef}
              type="text"
              placeholder="Buscar produtos..."
              className="w-full border border-gray-200 rounded-xl py-2.5 pl-10 pr-4 text-sm text-gray-900 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-gray-50"
            />
          </div>
        </form>

        {/* Cart */}
        <Link href="/cart" className="flex items-center gap-3 shrink-0 group">
          <div className="relative">
            <div className="w-10 h-10 bg-gray-100 group-hover:bg-gray-200 rounded-xl flex items-center justify-center text-gray-700 transition-colors">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <circle cx="9" cy="21" r="1" /><circle cx="20" cy="21" r="1" />
                <path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6" />
              </svg>
            </div>
            {totalItems > 0 && (
              <span className="absolute -top-1.5 -right-1.5 w-5 h-5 bg-blue-600 text-white text-xs font-bold rounded-full flex items-center justify-center leading-none">
                {totalItems}
              </span>
            )}
          </div>
          <div className="leading-tight">
            <p className="text-sm font-medium text-gray-900">Meu carrinho</p>
            <p className="text-sm text-gray-500">{formatCurrency(totalPrice)}</p>
          </div>
        </Link>

        {/* User */}
        {isAuthenticated ? (
          <Dropdown menu={userMenu} trigger={['click']}>
            <button className="w-9 h-9 rounded-full bg-blue-600 text-white text-sm font-bold flex items-center justify-center shrink-0 cursor-pointer border-0 hover:bg-blue-700 transition-colors">
              {user?.name?.[0]?.toUpperCase() ?? 'U'}
            </button>
          </Dropdown>
        ) : (
          <div className="flex gap-2 shrink-0">
            <Link href="/login" className="text-sm text-blue-600 hover:underline font-medium px-2 py-1.5">
              Entrar
            </Link>
            <Link href="/register" className="text-sm bg-blue-600 text-white px-3 py-1.5 rounded-lg hover:bg-blue-700 font-medium transition-colors">
              Cadastrar
            </Link>
          </div>
        )}
      </div>
    </header>
  );
}
