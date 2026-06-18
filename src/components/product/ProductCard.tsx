'use client';

import { useState } from 'react';
import Link from 'next/link';
import { message } from 'antd';
import type { Product } from '@/types';
import { useCart } from '@/context/CartContext';
import { useAuth } from '@/context/AuthContext';
import { useRouter } from 'next/navigation';
import { formatCurrency } from '@/lib/formatters';

const PLACEHOLDER_COLORS = ['#e8f4fd', '#f0f9f0', '#fef9e7', '#fdf2f8', '#f5f0ff', '#fff3e0'];

function placeholderColor(id: string) {
  const sum = id.split('').reduce((a, c) => a + c.charCodeAt(0), 0);
  return PLACEHOLDER_COLORS[sum % PLACEHOLDER_COLORS.length];
}

interface ProductCardProps {
  product: Product;
}

export default function ProductCard({ product }: ProductCardProps) {
  const { addItem } = useCart();
  const { isAuthenticated } = useAuth();
  const router = useRouter();
  const [messageApi, contextHolder] = message.useMessage();
  const [adding, setAdding] = useState(false);

  const inStock = product.quantity_available > 0;
  const lowStock = inStock && product.quantity_available <= 5;

  const handleAdd = async (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (!isAuthenticated) { router.push('/login'); return; }
    setAdding(true);
    try {
      await addItem(product.id, 1);
      messageApi.success(`${product.name} adicionado ao carrinho`);
    } catch {
      messageApi.error('Erro ao adicionar ao carrinho');
    } finally {
      setAdding(false);
    }
  };

  return (
    <>
      {contextHolder}
      <div className="bg-white rounded-2xl border border-gray-100 shadow-sm hover:shadow-md transition-shadow overflow-hidden flex flex-col">
        {/* Image */}
        <Link href={`/products/${product.id}`}>
          <div className="relative h-44 flex items-center justify-center overflow-hidden" style={{ backgroundColor: placeholderColor(product.id) }}>
            {product.image_url ? (
              <img src={product.image_url} alt={product.name} className="h-full w-full object-contain p-3" />
            ) : (
              <svg width="64" height="64" viewBox="0 0 24 24" fill="none" stroke="#d1d5db" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round">
                <rect x="3" y="3" width="18" height="18" rx="2" />
                <circle cx="8.5" cy="8.5" r="1.5" />
                <polyline points="21 15 16 10 5 21" />
              </svg>
            )}
            {inStock && (
              <span className={`absolute top-3 left-3 px-2.5 py-1 rounded-full text-xs font-medium ${
                lowStock ? 'bg-orange-100 text-orange-600' : 'bg-green-100 text-green-700'
              }`}>
                {lowStock ? 'Últimas unidades' : 'Em estoque'}
              </span>
            )}
            {!inStock && (
              <span className="absolute top-3 left-3 px-2.5 py-1 rounded-full text-xs font-medium bg-gray-100 text-gray-500">
                Sem estoque
              </span>
            )}
          </div>
        </Link>

        {/* Info */}
        <div className="p-4 flex flex-col flex-1">
          <Link href={`/products/${product.id}`} className="flex-1">
            <p className="font-semibold text-gray-900 line-clamp-1">{product.name}</p>
            <p className="text-xs text-gray-400 mt-0.5">{product.category.name}</p>
          </Link>
          <div className="flex items-center justify-between mt-3">
            <p className="text-blue-600 font-bold text-base">{formatCurrency(product.price)}</p>
            <button
              onClick={handleAdd}
              disabled={!inStock || adding}
              className={`w-9 h-9 rounded-xl flex items-center justify-center transition-colors ${
                inStock
                  ? 'bg-blue-50 hover:bg-blue-600 text-blue-600 hover:text-white cursor-pointer'
                  : 'bg-gray-100 text-gray-300 cursor-not-allowed'
              }`}
            >
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <circle cx="9" cy="21" r="1" /><circle cx="20" cy="21" r="1" />
                <path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6" />
              </svg>
            </button>
          </div>
        </div>
      </div>
    </>
  );
}
