import { Card } from 'antd';
import Link from 'next/link';
import type { Order } from '@/types';
import OrderStatusBadge from './OrderStatusBadge';
import PriceTag from '@/components/ui/PriceTag';
import { formatDate } from '@/lib/formatters';

interface OrderCardProps {
  order: Order;
}

export default function OrderCard({ order }: OrderCardProps) {
  return (
    <Link href={`/orders/${order.id}`}>
      <Card
        hoverable
        className="mb-3"
        size="small"
      >
        <div className="flex justify-between items-center">
          <div>
            <p className="text-xs text-gray-400">Pedido #{order.id.slice(0, 8)}</p>
            <p className="text-sm text-gray-500">{formatDate(order.created_at)}</p>
          </div>
          <div className="flex items-center gap-3">
            <OrderStatusBadge status={order.status} />
            <PriceTag value={order.total_amount} />
          </div>
        </div>
      </Card>
    </Link>
  );
}
