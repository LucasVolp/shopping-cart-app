import { Tag } from 'antd';
import { OrderStatus } from '@/types/enums';

const statusConfig: Record<OrderStatus, { color: string; label: string }> = {
  [OrderStatus.PENDING]: { color: 'orange', label: 'Pendente' },
  [OrderStatus.COMPLETED]: { color: 'green', label: 'Concluído' },
  [OrderStatus.CANCELED]: { color: 'red', label: 'Cancelado' },
  [OrderStatus.REFUNDED]: { color: 'blue', label: 'Reembolsado' },
};

interface OrderStatusBadgeProps {
  status: OrderStatus;
}

export default function OrderStatusBadge({ status }: OrderStatusBadgeProps) {
  const { color, label } = statusConfig[status] ?? {
    color: 'default',
    label: status,
  };
  return <Tag color={color}>{label}</Tag>;
}
