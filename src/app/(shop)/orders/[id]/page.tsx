'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { useParams } from 'next/navigation';
import { useRequireAuth } from '@/lib/useRequireAuth';
import { getOrderById } from '@/services/orders';
import { OrderStatus, PaymentMethod, PaymentStatus } from '@/types/enums';
import { formatCurrency } from '@/lib/formatters';
import type { OrderDetail } from '@/types';
import LoadingSpinner from '@/components/ui/LoadingSpinner';

const orderStatusConfig: Record<OrderStatus, { label: string; bg: string; text: string; dot: string }> = {
  [OrderStatus.PENDING]:   { label: 'Em andamento', bg: 'bg-orange-100', text: 'text-orange-600', dot: 'bg-orange-500' },
  [OrderStatus.COMPLETED]: { label: 'Entregue',     bg: 'bg-green-100',  text: 'text-green-600',  dot: 'bg-green-500'  },
  [OrderStatus.CANCELED]:  { label: 'Cancelado',    bg: 'bg-red-100',    text: 'text-red-600',    dot: 'bg-red-500'    },
  [OrderStatus.REFUNDED]:  { label: 'Reembolsado',  bg: 'bg-blue-100',   text: 'text-blue-600',   dot: 'bg-blue-500'   },
};

const paymentStatusConfig: Record<PaymentStatus, { label: string; color: string }> = {
  [PaymentStatus.PENDING]:   { label: 'Pendente',   color: 'text-orange-500' },
  [PaymentStatus.COMPLETED]: { label: 'Aprovado',   color: 'text-green-600'  },
  [PaymentStatus.FAILED]:    { label: 'Recusado',   color: 'text-red-600'    },
  [PaymentStatus.REFUNDED]:  { label: 'Estornado',  color: 'text-blue-600'   },
};

const paymentMethodLabel: Record<PaymentMethod, string> = {
  [PaymentMethod.CREDIT_CARD]: 'Cartão de crédito',
  [PaymentMethod.DEBIT_CARD]:  'Cartão de débito',
  [PaymentMethod.PIX]:         'PIX',
  [PaymentMethod.PAYPAL]:      'PayPal',
};

function formatDateTime(iso: string) {
  return new Intl.DateTimeFormat('pt-BR', {
    day: 'numeric', month: 'long', year: 'numeric',
    hour: '2-digit', minute: '2-digit',
  }).format(new Date(iso));
}

export default function OrderDetailPage() {
  const { isLoading: authLoading } = useRequireAuth();
  const params = useParams();
  const id = params.id as string;

  const [order, setOrder] = useState<OrderDetail | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    if (!id) return;
    getOrderById(id)
      .then(setOrder)
      .catch(() => setError('Pedido não encontrado.'))
      .finally(() => setLoading(false));
  }, [id]);

  if (authLoading || loading) return <LoadingSpinner />;

  if (error || !order) {
    return (
      <div className="text-center py-20">
        <p className="text-gray-400 mb-4">{error || 'Pedido não encontrado.'}</p>
        <Link href="/orders" className="text-blue-600 hover:underline text-sm">
          Ver todos os pedidos
        </Link>
      </div>
    );
  }

  const statusCfg = orderStatusConfig[order.status];
  const paymentCfg = order.payment ? paymentStatusConfig[order.payment.payment_status] : null;

  return (
    <div className="max-w-2xl mx-auto py-10 px-4">
      {/* Back */}
      <Link href="/orders" className="inline-flex items-center gap-1.5 text-sm text-gray-500 hover:text-gray-700 mb-6">
        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="m15 18-6-6 6-6" />
        </svg>
        Voltar para pedidos
      </Link>

      {/* Header */}
      <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6 mb-4">
        <div className="flex items-start justify-between gap-4">
          <div>
            <p className="text-xs text-gray-400 mb-1">Número do pedido</p>
            <p className="font-bold text-gray-900 text-lg">#{order.id.slice(0, 8).toUpperCase()}</p>
            <p className="text-sm text-gray-400 mt-1">{formatDateTime(order.created_at)}</p>
          </div>
          <span className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-sm font-medium ${statusCfg.bg} ${statusCfg.text}`}>
            <span className={`w-1.5 h-1.5 rounded-full ${statusCfg.dot}`} />
            {statusCfg.label}
          </span>
        </div>
      </div>

      {/* Items */}
      <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6 mb-4">
        <h2 className="font-semibold text-gray-900 mb-4">Itens do pedido</h2>
        <div className="space-y-3">
          {order.items.map((item) => (
            <div key={item.id} className="flex items-center justify-between py-2 border-b border-gray-50 last:border-0">
              <div className="flex-1 min-w-0">
                <p className="text-sm font-medium text-gray-900 truncate">{item.product_name}</p>
                <p className="text-xs text-gray-400 mt-0.5">
                  {formatCurrency(item.unit_price)} × {item.quantity}
                </p>
              </div>
              <p className="text-sm font-semibold text-gray-900 ml-4 shrink-0">
                {formatCurrency(item.unit_price * item.quantity)}
              </p>
            </div>
          ))}
        </div>

        <div className="flex justify-between font-bold text-gray-900 pt-4 mt-2 border-t border-gray-100">
          <span>Total</span>
          <span className="text-blue-600">{formatCurrency(order.total_amount)}</span>
        </div>
      </div>

      {/* Payment */}
      {order.payment && (
        <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6 mb-6">
          <h2 className="font-semibold text-gray-900 mb-4">Pagamento</h2>
          <div className="space-y-2.5 text-sm">
            <div className="flex justify-between">
              <span className="text-gray-500">Método</span>
              <span className="font-medium text-gray-900">
                {paymentMethodLabel[order.payment.payment_method]}
              </span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-500">Status</span>
              <span className={`font-semibold ${paymentCfg?.color}`}>
                {paymentCfg?.label}
              </span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-500">Valor cobrado</span>
              <span className="font-medium text-gray-900">{formatCurrency(order.payment.total_amount)}</span>
            </div>
          </div>
        </div>
      )}

      {/* Actions */}
      <div className="flex gap-3">
        <Link
          href="/"
          className="flex-1 text-center border border-gray-200 rounded-xl py-3 text-sm font-medium text-gray-700 hover:bg-gray-50 transition-colors"
        >
          Continuar comprando
        </Link>
        <Link
          href="/orders"
          className="flex-1 text-center bg-blue-600 hover:bg-blue-700 rounded-xl py-3 text-sm font-medium text-white transition-colors"
        >
          Ver todos os pedidos
        </Link>
      </div>
    </div>
  );
}
