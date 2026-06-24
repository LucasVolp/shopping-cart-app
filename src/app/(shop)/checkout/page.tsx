'use client';

import { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useRequireAuth } from '@/lib/useRequireAuth';
import { useAuth } from '@/context/AuthContext';
import { useCart } from '@/context/CartContext';
import { checkout } from '@/services/orders';
import { PaymentMethod } from '@/types/enums';
import { formatCurrency } from '@/lib/formatters';

const PLACEHOLDER_COLORS = ['#e8f4fd', '#f0f9f0', '#fef9e7', '#fdf2f8', '#f5f0ff', '#fff3e0'];
function placeholderColor(id: string) {
  const sum = id.split('').reduce((a, c) => a + c.charCodeAt(0), 0);
  return PLACEHOLDER_COLORS[sum % PLACEHOLDER_COLORS.length];
}

const PAYMENT_OPTIONS = [
  {
    value: PaymentMethod.CREDIT_CARD,
    label: 'Cartão de crédito',
    desc: 'Pague com seu cartão de crédito',
    right: (
      <div className="flex gap-1.5 items-center">
        <span className="px-2 py-0.5 bg-blue-600 text-white text-xs font-bold rounded">VISA</span>
        <span className="px-2 py-0.5 bg-red-500 text-white text-xs font-bold rounded">MC</span>
        <span className="px-2 py-0.5 bg-blue-400 text-white text-xs font-bold rounded">ELO</span>
      </div>
    ),
    Icon: () => (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <rect x="1" y="4" width="22" height="16" rx="2" /><line x1="1" y1="10" x2="23" y2="10" />
      </svg>
    ),
  },
  {
    value: PaymentMethod.DEBIT_CARD,
    label: 'Cartão de débito',
    desc: 'Pague com seu cartão de débito',
    right: (
      <div className="flex gap-1.5 items-center">
        <span className="px-2 py-0.5 bg-green-600 text-white text-xs font-bold rounded">VISA</span>
        <span className="px-2 py-0.5 bg-orange-500 text-white text-xs font-bold rounded">MC</span>
      </div>
    ),
    Icon: () => (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <rect x="1" y="4" width="22" height="16" rx="2" /><line x1="1" y1="10" x2="23" y2="10" />
        <line x1="5" y1="15" x2="9" y2="15" />
      </svg>
    ),
  },
  {
    value: PaymentMethod.PIX,
    label: 'PIX',
    desc: 'Pague com PIX',
    right: (
      <span className="px-3 py-0.5 bg-green-500 text-white text-xs font-bold rounded-full">PIX</span>
    ),
    Icon: () => (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="m4.5 16.5 15-9M4.5 7.5l15 9" /><circle cx="4.5" cy="12" r="2.5" /><circle cx="19.5" cy="12" r="2.5" />
      </svg>
    ),
  },
];

export default function CheckoutPage() {
  const { isLoading: authLoading } = useRequireAuth();
  const { userId } = useAuth();
  const { cart, totalPrice, refreshCart } = useCart();
  const router = useRouter();

  const [paymentMethod, setPaymentMethod] = useState<PaymentMethod>(PaymentMethod.CREDIT_CARD);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  // Address fields — decorative (backend does not store address)
  const [name, setName] = useState('');
  const [cep, setCep] = useState('');
  const [address, setAddress] = useState('');
  const [number, setNumber] = useState('');
  const [complement, setComplement] = useState('');
  const [neighborhood, setNeighborhood] = useState('');
  const [city, setCity] = useState('');
  const [uf, setUf] = useState('');
  const [phone, setPhone] = useState('');
  const [saveAddress, setSaveAddress] = useState(false);

  const handleSubmit = async (e: { preventDefault(): void }) => {
    e.preventDefault();
    if (!userId) return;
    setLoading(true);
    setError('');
    try {
      const order = await checkout(userId, { payment_method: paymentMethod });
      await refreshCart();
      router.push(`/orders/${order.id}`);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Erro ao finalizar pedido');
    } finally {
      setLoading(false);
    }
  };

  if (authLoading) return null;

  const items = cart?.items ?? [];

  return (
    <form onSubmit={handleSubmit}>
      <div className="grid grid-cols-1 lg:grid-cols-[1fr_380px] gap-8 items-start">
        {/* ── Left column ── */}
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Checkout</h1>
          <p className="text-gray-500 mt-1 mb-6">Finalize sua compra preenchendo os dados abaixo.</p>

          {/* Steps */}
          <div className="flex items-center gap-0 mb-8">
            {[
              { n: 1, label: 'Entrega' },
              { n: 2, label: 'Pagamento' },
              { n: 3, label: 'Revisão' },
            ].map(({ n, label }, i) => (
              <div key={n} className="flex items-center flex-1 last:flex-none">
                <div className={`flex items-center gap-2 ${n === 1 ? 'text-blue-600' : 'text-gray-400'}`}>
                  <div className={`w-7 h-7 rounded-full flex items-center justify-center text-xs font-bold shrink-0 ${
                    n === 1 ? 'bg-blue-600 text-white' : 'border-2 border-gray-300 text-gray-400'
                  }`}>
                    {n}
                  </div>
                  <span className={`text-sm font-medium ${n === 1 ? 'text-blue-600' : 'text-gray-400'}`}>{label}</span>
                </div>
                {i < 2 && <div className="flex-1 h-px bg-gray-200 mx-3" />}
              </div>
            ))}
          </div>

          {/* Address */}
          <section className="mb-8">
            <h2 className="text-base font-semibold text-blue-600 mb-4">Endereço de entrega</h2>
            <div className="space-y-3">
              <div>
                <label className="block text-sm text-gray-700 mb-1">Nome completo</label>
                <input
                  type="text" value={name} onChange={(e) => setName(e.target.value)}
                  placeholder="Digite seu nome completo"
                  className="w-full border border-gray-200 rounded-xl py-2.5 px-4 text-sm text-gray-900 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                />
              </div>
              <div className="grid grid-cols-[160px_1fr] gap-3">
                <div>
                  <label className="block text-sm text-gray-700 mb-1">CEP</label>
                  <input
                    type="text" value={cep} onChange={(e) => setCep(e.target.value)}
                    placeholder="00000-000"
                    className="w-full border border-gray-200 rounded-xl py-2.5 px-4 text-sm text-gray-900 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  />
                </div>
                <div>
                  <label className="block text-sm text-gray-700 mb-1">Endereço</label>
                  <input
                    type="text" value={address} onChange={(e) => setAddress(e.target.value)}
                    placeholder="Digite seu endereço"
                    className="w-full border border-gray-200 rounded-xl py-2.5 px-4 text-sm text-gray-900 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  />
                </div>
              </div>
              <div className="grid grid-cols-[160px_1fr] gap-3">
                <div>
                  <label className="block text-sm text-gray-700 mb-1">Número</label>
                  <input
                    type="text" value={number} onChange={(e) => setNumber(e.target.value)}
                    placeholder="123"
                    className="w-full border border-gray-200 rounded-xl py-2.5 px-4 text-sm text-gray-900 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  />
                </div>
                <div>
                  <label className="block text-sm text-gray-700 mb-1">Complemento (opcional)</label>
                  <input
                    type="text" value={complement} onChange={(e) => setComplement(e.target.value)}
                    placeholder="Apto, bloco, etc."
                    className="w-full border border-gray-200 rounded-xl py-2.5 px-4 text-sm text-gray-900 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  />
                </div>
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-sm text-gray-700 mb-1">Bairro</label>
                  <input
                    type="text" value={neighborhood} onChange={(e) => setNeighborhood(e.target.value)}
                    placeholder="Digite seu bairro"
                    className="w-full border border-gray-200 rounded-xl py-2.5 px-4 text-sm text-gray-900 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  />
                </div>
                <div>
                  <label className="block text-sm text-gray-700 mb-1">Cidade</label>
                  <input
                    type="text" value={city} onChange={(e) => setCity(e.target.value)}
                    placeholder="Digite sua cidade"
                    className="w-full border border-gray-200 rounded-xl py-2.5 px-4 text-sm text-gray-900 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  />
                </div>
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-sm text-gray-700 mb-1">Estado</label>
                  <div className="relative">
                    <select
                      value={uf} onChange={(e) => setUf(e.target.value)}
                      className="w-full appearance-none border border-gray-200 rounded-xl py-2.5 pl-4 pr-8 text-sm text-gray-900 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-white"
                    >
                      <option value="">Selecione seu estado</option>
                      {['AC','AL','AP','AM','BA','CE','DF','ES','GO','MA','MT','MS','MG','PA','PB','PR','PE','PI','RJ','RN','RS','RO','RR','SC','SP','SE','TO'].map((s) => (
                        <option key={s} value={s}>{s}</option>
                      ))}
                    </select>
                    <span className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-gray-400">
                      <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="m6 9 6 6 6-6" /></svg>
                    </span>
                  </div>
                </div>
                <div>
                  <label className="block text-sm text-gray-700 mb-1">Telefone</label>
                  <input
                    type="tel" value={phone} onChange={(e) => setPhone(e.target.value)}
                    placeholder="(00) 00000-0000"
                    className="w-full border border-gray-200 rounded-xl py-2.5 px-4 text-sm text-gray-900 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  />
                </div>
              </div>
              <label className="flex items-center gap-2 text-sm text-gray-600 cursor-pointer mt-1">
                <input
                  type="checkbox" checked={saveAddress} onChange={(e) => setSaveAddress(e.target.checked)}
                  className="w-4 h-4 rounded border-gray-300 accent-blue-600"
                />
                Salvar endereço para próximas compras
              </label>
            </div>
          </section>

          {/* Payment */}
          <section className="mb-8">
            <h2 className="text-base font-semibold text-gray-900 mb-4">Forma de pagamento</h2>
            <div className="space-y-3">
              {PAYMENT_OPTIONS.map(({ value, label, desc, right, Icon }) => {
                const selected = paymentMethod === value;
                return (
                  <button
                    key={value}
                    type="button"
                    onClick={() => setPaymentMethod(value)}
                    className={`w-full flex items-center gap-4 p-4 rounded-xl border-2 transition-colors cursor-pointer text-left ${
                      selected ? 'border-blue-500 bg-blue-50/40' : 'border-gray-200 bg-white hover:border-gray-300'
                    }`}
                  >
                    <div className={`w-4 h-4 rounded-full border-2 shrink-0 flex items-center justify-center ${
                      selected ? 'border-blue-600' : 'border-gray-300'
                    }`}>
                      {selected && <div className="w-2 h-2 rounded-full bg-blue-600" />}
                    </div>
                    <div className={`w-10 h-10 rounded-xl flex items-center justify-center shrink-0 ${
                      selected ? 'bg-blue-100 text-blue-600' : 'bg-gray-100 text-gray-500'
                    }`}>
                      <Icon />
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="font-medium text-gray-900 text-sm">{label}</p>
                      <p className="text-xs text-gray-400">{desc}</p>
                    </div>
                    <div className="shrink-0">{right}</div>
                  </button>
                );
              })}
            </div>
          </section>

          {error && (
            <div className="mb-4 p-3 bg-red-50 border border-red-200 text-red-600 rounded-xl text-sm">
              {error}
            </div>
          )}

          <button
            type="submit"
            disabled={loading || items.length === 0}
            className="w-full bg-blue-600 hover:bg-blue-700 text-white font-semibold py-4 rounded-xl transition-colors disabled:opacity-50 cursor-pointer text-base"
          >
            {loading ? 'Processando...' : 'Continuar para revisão'}
          </button>
          <p className="flex items-center justify-center gap-2 mt-3 text-xs text-gray-400">
            <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" /></svg>
            Ambiente 100% seguro
          </p>
        </div>

        {/* ── Right column — order summary ── */}
        <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6 sticky top-24">
          <div className="flex items-center justify-between mb-5">
            <h2 className="font-bold text-gray-900 text-base">Resumo do pedido</h2>
            <Link href="/cart" className="text-sm text-blue-600 hover:underline">
              Editar carrinho
            </Link>
          </div>

          {/* Items */}
          <div className="space-y-4 mb-5">
            {items.length === 0 ? (
              <p className="text-sm text-gray-400 text-center py-4">Carrinho vazio</p>
            ) : (
              items.map((item) => (
                <div key={item.id} className="flex items-center gap-3">
                  <div
                    className="w-14 h-14 rounded-xl shrink-0 flex items-center justify-center"
                    style={{ backgroundColor: placeholderColor(item.product.id) }}
                  >
                    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#d1d5db" strokeWidth="1.2">
                      <rect x="3" y="3" width="18" height="18" rx="2" />
                      <circle cx="8.5" cy="8.5" r="1.5" />
                      <polyline points="21 15 16 10 5 21" />
                    </svg>
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-medium text-gray-900 line-clamp-1">{item.product.name}</p>
                    <p className="text-xs text-gray-400 mt-0.5">Qtd: {item.quantity}</p>
                  </div>
                  <p className="text-sm font-semibold text-gray-900 shrink-0">
                    {formatCurrency(item.product.price * item.quantity)}
                  </p>
                </div>
              ))
            )}
          </div>

          <div className="border-t border-gray-100 pt-4 space-y-2.5">
            <div className="flex justify-between text-sm text-gray-600">
              <span>Subtotal</span>
              <span>{formatCurrency(totalPrice)}</span>
            </div>
            <div className="flex justify-between text-sm text-gray-600">
              <span>Frete</span>
              <span className="text-green-600 font-medium">Grátis</span>
            </div>
            <div className="flex justify-between text-sm text-gray-600">
              <span>Descontos</span>
              <span className="text-green-600">- {formatCurrency(0)}</span>
            </div>
            <div className="flex justify-between font-bold text-gray-900 pt-2 border-t border-gray-100">
              <span>Total</span>
              <span className="text-blue-600 text-lg">{formatCurrency(totalPrice)}</span>
            </div>
          </div>

          {/* Delivery info */}
          <div className="mt-5 p-4 bg-blue-50 rounded-xl flex gap-3">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#3b82f6" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="shrink-0 mt-0.5">
              <rect x="1" y="3" width="15" height="13" /><polygon points="16 8 20 8 23 11 23 16 16 16 16 8" /><circle cx="5.5" cy="18.5" r="2.5" /><circle cx="18.5" cy="18.5" r="2.5" />
            </svg>
            <div>
              <p className="text-sm font-semibold text-blue-700">Prazo de entrega</p>
              <p className="text-xs text-blue-600 mt-0.5">De 2 a 5 dias úteis para capitais</p>
              <p className="text-xs text-blue-600">De 5 a 10 dias úteis para demais regiões</p>
            </div>
          </div>

          {/* Trust badges */}
          <div className="mt-4 space-y-3">
            {[
              { icon: <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" /></svg>, title: 'Compra segura', desc: 'Seus dados protegidos' },
              { icon: <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" /></svg>, title: 'Suporte', desc: 'Atendimento de segunda a sexta' },
              { icon: <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><polyline points="1 4 1 10 7 10" /><path d="M3.51 15a9 9 0 1 0 .49-3.5" /></svg>, title: 'Devolução garantida', desc: '7 dias para devolução gratuita' },
            ].map(({ icon, title, desc }) => (
              <div key={title} className="flex items-start gap-3">
                <div className="w-8 h-8 bg-gray-100 rounded-lg flex items-center justify-center text-gray-500 shrink-0">
                  {icon}
                </div>
                <div>
                  <p className="text-sm font-medium text-gray-900">{title}</p>
                  <p className="text-xs text-gray-400">{desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </form>
  );
}
