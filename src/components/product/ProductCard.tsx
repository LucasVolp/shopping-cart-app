'use client';

import { Card, Button, message, Tag } from 'antd';
import { ShoppingCartOutlined } from '@ant-design/icons';
import Link from 'next/link';
import type { Product } from '@/types';
import PriceTag from '@/components/ui/PriceTag';
import { useCart } from '@/context/CartContext';
import { useAuth } from '@/context/AuthContext';
import { useRouter } from 'next/navigation';

interface ProductCardProps {
  product: Product;
}

export default function ProductCard({ product }: ProductCardProps) {
  const { addItem } = useCart();
  const { isAuthenticated } = useAuth();
  const router = useRouter();
  const [messageApi, contextHolder] = message.useMessage();

  const handleAdd = async () => {
    if (!isAuthenticated) {
      router.push('/login');
      return;
    }
    try {
      await addItem(product.id, 1);
      messageApi.success(`${product.name} adicionado ao carrinho`);
    } catch {
      messageApi.error('Erro ao adicionar ao carrinho');
    }
  };

  return (
    <>
      {contextHolder}
      <Card
        hoverable
        actions={[
          <Button
            key="add"
            type="primary"
            icon={<ShoppingCartOutlined />}
            onClick={handleAdd}
            disabled={product.quantity_available === 0}
            block
          >
            {product.quantity_available === 0 ? 'Sem estoque' : 'Adicionar'}
          </Button>,
        ]}
      >
        <Link href={`/products/${product.id}`}>
          <div className="mb-2">
            <Tag color="blue" className="text-xs">
              {product.category.name}
            </Tag>
          </div>
          <Card.Meta
            title={<span className="text-base">{product.name}</span>}
            description={
              <p className="text-sm text-gray-500 line-clamp-2">
                {product.description}
              </p>
            }
          />
          <div className="mt-3 flex justify-between items-center">
            <PriceTag value={product.price} className="text-lg font-bold text-blue-600" />
            <span className="text-xs text-gray-400">
              {product.quantity_available} em estoque
            </span>
          </div>
        </Link>
      </Card>
    </>
  );
}
