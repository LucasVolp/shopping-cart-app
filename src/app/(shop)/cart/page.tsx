'use client';

import Link from 'next/link';
import { Button, Popconfirm } from 'antd';
import { DeleteOutlined } from '@ant-design/icons';
import { useCart } from '@/context/CartContext';
import CartItem from '@/components/cart/CartItem';
import CartSummary from '@/components/cart/CartSummary';
import EmptyState from '@/components/ui/EmptyState';
import LoadingSpinner from '@/components/ui/LoadingSpinner';

export default function CartPage() {
  const { cart, isLoading, clearCart, totalItems } = useCart();

  if (isLoading && !cart) return <LoadingSpinner />;

  if (!cart || cart.items.length === 0) {
    return (
      <div className="text-center py-16">
        <EmptyState description="Seu carrinho está vazio" />
        <Link href="/" className="text-blue-600 hover:underline">
          Continuar comprando
        </Link>
      </div>
    );
  }

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-2xl font-bold text-gray-800">
          Carrinho ({totalItems} {totalItems === 1 ? 'item' : 'itens'})
        </h1>
        <Popconfirm
          title="Limpar carrinho?"
          description="Todos os itens serão removidos."
          onConfirm={clearCart}
          okText="Sim"
          cancelText="Não"
        >
          <Button danger icon={<DeleteOutlined />}>
            Limpar carrinho
          </Button>
        </Popconfirm>
      </div>
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 bg-white rounded-lg p-4 shadow-sm">
          {cart.items.map((item) => (
            <CartItem key={item.id} item={item} />
          ))}
        </div>
        <div>
          <CartSummary />
        </div>
      </div>
    </div>
  );
}
