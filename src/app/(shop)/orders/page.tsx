'use client';

import { useState, useEffect, useMemo } from 'react';
import Link from 'next/link';
import { useRequireAuth } from '@/lib/useRequireAuth';
import { useAuth } from '@/context/AuthContext';
import { getOrdersByUser } from '@/services/orders';
import { OrderStatus } from '@/types/enums';
import { formatCurrency } from '@/lib/formatters';
import type { Order } from '@/types';

const ITEMS_PER_PAGE = 4;

const statusConfig: Record<OrderStatus, { label: string; bg: string; text: string; dot: string }> = {
  [OrderStatus.PENDING]:   { label: 'Em andamento', bg: 'bg-orange-100', text: 'text-orange-600', dot: 'bg-orange-500' },
  [OrderStatus.COMPLETED]: { label: 'Entregue',     bg: 'bg-green-100',  text: 'text-green-600',  dot: 'bg-green-500'  },
  [OrderStatus.CANCELED]:  { label: 'Cancelado',    bg: 'bg-red-100',    text: 'text-red-600',    dot: 'bg-red-500'    },
  [OrderStatus.REFUNDED]:  { label: 'Reembolsado',  bg: 'bg-blue-100',   text: 'text-blue-600',   dot: 'bg-blue-500'   },
};

const tabs = [
  { key: 'all', label: 'Todos' },
  { key: OrderStatus.PENDING,   label: 'Em andamento' },
  { key: OrderStatus.COMPLETED, label: 'Entregues'    },
  { key: OrderStatus.CANCELED,  label: 'Cancelados'   },
];

function formatDateTime(iso: string) {
  return new Intl.DateTimeFormat('pt-BR', {
    day: 'numeric', month: 'long', year: 'numeric',
    hour: '2-digit', minute: '2-digit',
  }).format(new Date(iso));
}

function formatShortDate(iso: string) {
  return new Intl.DateTimeFormat('pt-BR', {
    day: '2-digit', month: '2-digit', year: 'numeric',
  }).format(new Date(iso));
}

function StatusDate({ order }: { order: Order }) {
  if (order.status === OrderStatus.COMPLETED) {
    return (
      <p className="text-xs text-gray-400 mt-1">
        Entregue em: <span className="font-semibold text-gray-600">{formatShortDate(order.updated_at)}</span>
      </p>
    );
  }
  if (order.status === OrderStatus.CANCELED || order.status === OrderStatus.REFUNDED) {
    return (
      <p className="text-xs text-gray-400 mt-1">
        Cancelado em: <span className="font-semibold text-gray-600">{formatShortDate(order.updated_at)}</span>
      </p>
    );
  }
  return null;
}

export default function OrdersPage() {
  const { isLoading: authLoading } = useRequireAuth();
  const { userId } = useAuth();

  const [orders, setOrders] = useState<Order[]>([]);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState('all');
  const [search, setSearch] = useState('');
  const [page, setPage] = useState(1);

  useEffect(() => {
    if (!userId) return;
    getOrdersByUser(userId)
      .then(setOrders)
      .finally(() => setLoading(false));
  }, [userId]);

  const filtered = useMemo(() => {
    let result = orders;
    if (activeTab !== 'all') result = result.filter((o) => o.status === activeTab);
    if (search.trim()) {
      const q = search.trim().toLowerCase();
      result = result.filter((o) => o.id.toLowerCase().includes(q));
    }
    return result;
  }, [orders, activeTab, search]);

  const totalPages = Math.max(1, Math.ceil(filtered.length / ITEMS_PER_PAGE));
  const paginated = filtered.slice((page - 1) * ITEMS_PER_PAGE, page * ITEMS_PER_PAGE);

  const handleTabChange = (key: string) => { setActiveTab(key); setPage(1); };
  const handleSearch = (value: string) => { setSearch(value); setPage(1); };

  if (authLoading) return null;

  return (
    <div className="max-w-4xl mx-auto px-4 py-10">
      {/* Header */}
      <div className="text-center mb-8">
        <h1 className="text-4xl font-bold text-gray-900">Histórico de Pedidos</h1>
        <p className="text-gray-500 mt-2">Acompanhe seus pedidos e confira o status de cada um deles.</p>
      </div>

      {/* Search + Filter */}
      <div className="flex gap-3 mb-6">
        <div className="relative flex-1">
          <span className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <circle cx="11" cy="11" r="8" /><path d="m21 21-4.35-4.35" />
            </svg>
          </span>
          <input
            type="text"
            value={search}
            onChange={(e) => handleSearch(e.target.value)}
            placeholder="Buscar pedido por número..."
            className="w-full border border-gray-200 rounded-xl py-3 pl-10 pr-4 text-gray-900 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-white"
          />
        </div>
        <button className="flex items-center gap-2 border border-gray-200 rounded-xl px-4 py-3 text-gray-600 bg-white hover:bg-gray-50 transition-colors text-sm font-medium cursor-pointer shrink-0">
          <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <rect x="3" y="4" width="18" height="18" rx="2" /><path d="M16 2v4M8 2v4M3 10h18" />
          </svg>
          Filtrar por período
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="m6 9 6 6 6-6" />
          </svg>
        </button>
      </div>

      {/* Tabs */}
      <div className="flex border-b border-gray-200 mb-6 bg-white rounded-t-xl overflow-hidden">
        {tabs.map((tab) => (
          <button
            key={tab.key}
            onClick={() => handleTabChange(tab.key)}
            className={`px-6 py-3 text-sm font-medium transition-colors cursor-pointer ${
              activeTab === tab.key
                ? 'border-b-2 border-blue-600 text-blue-600'
                : 'text-gray-500 hover:text-gray-700'
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {/* Order list */}
      {loading ? (
        <div className="text-center py-16 text-gray-400">Carregando pedidos...</div>
      ) : paginated.length === 0 ? (
        <div className="text-center py-16 text-gray-400">Nenhum pedido encontrado.</div>
      ) : (
        <div className="space-y-3">
          {paginated.map((order) => {
            const cfg = statusConfig[order.status];
            return (
              <div
                key={order.id}
                className="bg-white rounded-2xl border border-gray-100 shadow-sm p-5 flex items-center gap-5"
              >
                {/* Icon */}
                <div className={`w-12 h-12 rounded-xl flex items-center justify-center shrink-0 ${cfg.bg}`}>
                  <svg width="22" height="22" viewBox="0 0 24 24" fill="none" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" stroke="currentColor" className={cfg.text}>
                    <path d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z" />
                    <line x1="3" y1="6" x2="21" y2="6" />
                    <path d="M16 10a4 4 0 0 1-8 0" />
                  </svg>
                </div>

                {/* Order info */}
                <div className="flex-1 min-w-0">
                  <p className="font-semibold text-gray-900">#{order.id.slice(0, 8).toUpperCase()}</p>
                  <p className="text-sm text-gray-400">{formatDateTime(order.created_at)}</p>
                </div>

                {/* Total */}
                <div className="text-center shrink-0">
                  <p className="text-xs text-gray-400 mb-0.5">Total</p>
                  <p className="font-bold text-gray-900">{formatCurrency(order.total_amount)}</p>
                </div>

                {/* Status */}
                <div className="shrink-0 text-center min-w-37.5">
                  <p className="text-xs text-gray-400 mb-1">Status</p>
                  <span className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-medium ${cfg.bg} ${cfg.text}`}>
                    <span className={`w-1.5 h-1.5 rounded-full ${cfg.dot}`} />
                    {cfg.label}
                  </span>
                  <StatusDate order={order} />
                </div>

                {/* Action */}
                <Link
                  href={`/orders/${order.id}`}
                  className="shrink-0 flex items-center gap-1 border border-gray-200 hover:bg-gray-50 text-gray-700 text-sm font-medium px-4 py-2 rounded-xl transition-colors"
                >
                  Ver detalhes
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="m9 18 6-6-6-6" />
                  </svg>
                </Link>
              </div>
            );
          })}
        </div>
      )}

      {/* Pagination */}
      {totalPages > 1 && (
        <div className="flex justify-center items-center gap-2 mt-8">
          <button
            onClick={() => setPage((p) => Math.max(1, p - 1))}
            disabled={page === 1}
            className="w-9 h-9 rounded-lg border border-gray-200 bg-white flex items-center justify-center text-gray-500 hover:bg-gray-50 disabled:opacity-40 disabled:cursor-not-allowed cursor-pointer"
          >
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="m15 18-6-6 6-6" />
            </svg>
          </button>
          {Array.from({ length: totalPages }, (_, i) => i + 1).map((n) => (
            <button
              key={n}
              onClick={() => setPage(n)}
              className={`w-9 h-9 rounded-lg text-sm font-medium transition-colors cursor-pointer ${
                n === page
                  ? 'bg-blue-600 text-white'
                  : 'border border-gray-200 bg-white text-gray-600 hover:bg-gray-50'
              }`}
            >
              {n}
            </button>
          ))}
          <button
            onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
            disabled={page === totalPages}
            className="w-9 h-9 rounded-lg border border-gray-200 bg-white flex items-center justify-center text-gray-500 hover:bg-gray-50 disabled:opacity-40 disabled:cursor-not-allowed cursor-pointer"
          >
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="m9 18 6-6-6-6" />
            </svg>
          </button>
        </div>
      )}
    </div>
  );
}
