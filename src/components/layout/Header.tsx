'use client';

import { Badge, Button, Dropdown } from 'antd';
import {
  ShoppingCartOutlined,
  UserOutlined,
  LogoutOutlined,
  OrderedListOutlined,
} from '@ant-design/icons';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useAuth } from '@/context/AuthContext';
import { useCart } from '@/context/CartContext';

export default function Header() {
  const { user, isAuthenticated, logout } = useAuth();
  const { totalItems } = useCart();
  const router = useRouter();

  const handleLogout = () => {
    logout();
    router.push('/login');
  };

  const userMenu = {
    items: [
      {
        key: 'profile',
        icon: <UserOutlined />,
        label: <Link href="/profile">Meu Perfil</Link>,
      },
      {
        key: 'orders',
        icon: <OrderedListOutlined />,
        label: <Link href="/orders">Meus Pedidos</Link>,
      },
      { type: 'divider' as const },
      {
        key: 'logout',
        icon: <LogoutOutlined />,
        label: 'Sair',
        danger: true,
        onClick: handleLogout,
      },
    ],
  };

  return (
    <header className="bg-white border-b border-gray-200 sticky top-0 z-50">
      <div className="max-w-6xl mx-auto px-4 h-16 flex items-center justify-between">
        <Link href="/" className="text-xl font-bold text-blue-600 no-underline">
          🛒 Shopping Cart
        </Link>

        <div className="flex items-center gap-4">
          <Link href="/cart">
            <Badge count={totalItems} size="small">
              <Button
                type="text"
                icon={<ShoppingCartOutlined style={{ fontSize: 22 }} />}
              />
            </Badge>
          </Link>

          {isAuthenticated ? (
            <Dropdown menu={userMenu} trigger={['click']}>
              <Button type="text" icon={<UserOutlined />}>
                {user?.name}
              </Button>
            </Dropdown>
          ) : (
            <div className="flex gap-2">
              <Link href="/login">
                <Button type="text">Entrar</Button>
              </Link>
              <Link href="/register">
                <Button type="primary">Cadastrar</Button>
              </Link>
            </div>
          )}
        </div>
      </div>
    </header>
  );
}
