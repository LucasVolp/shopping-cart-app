'use client';

import { InputNumber, Button, Popconfirm } from 'antd';
import { DeleteOutlined } from '@ant-design/icons';
import { useRef } from 'react';
import type { CartItem as CartItemType } from '@/types';
import { useCart } from '@/context/CartContext';
import PriceTag from '@/components/ui/PriceTag';

interface CartItemProps {
  item: CartItemType;
}

export default function CartItem({ item }: CartItemProps) {
  const { updateItem, removeItem } = useCart();
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const handleQuantityChange = (value: number | null) => {
    if (!value || value < 1) return;
    if (timerRef.current) clearTimeout(timerRef.current);
    timerRef.current = setTimeout(() => {
      updateItem(item.id, value);
    }, 400);
  };

  return (
    <div className="flex items-center justify-between py-3 border-b border-gray-100 last:border-0">
      <div className="flex-1 min-w-0">
        <p className="font-medium text-gray-800 truncate">{item.product.name}</p>
        <PriceTag value={item.product.price} className="text-sm text-gray-500" />
      </div>
      <div className="flex items-center gap-3 ml-4">
        <InputNumber
          min={1}
          defaultValue={item.quantity}
          onChange={handleQuantityChange}
          size="small"
          style={{ width: 70 }}
        />
        <PriceTag
          value={item.product.price * item.quantity}
          className="font-semibold text-blue-600 w-24 text-right"
        />
        <Popconfirm
          title="Remover item?"
          onConfirm={() => removeItem(item.id)}
          okText="Sim"
          cancelText="Não"
        >
          <Button
            type="text"
            danger
            icon={<DeleteOutlined />}
            size="small"
          />
        </Popconfirm>
      </div>
    </div>
  );
}
