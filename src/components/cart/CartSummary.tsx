import { Button, Divider } from 'antd';
import Link from 'next/link';
import { useCart } from '@/context/CartContext';
import PriceTag from '@/components/ui/PriceTag';

export default function CartSummary() {
  const { totalItems, totalPrice } = useCart();

  return (
    <div className="bg-white rounded-lg p-4 shadow-sm">
      <h3 className="font-semibold text-gray-700 mb-3">Resumo do Carrinho</h3>
      <div className="flex justify-between text-sm text-gray-600 mb-1">
        <span>Itens</span>
        <span>{totalItems}</span>
      </div>
      <Divider className="my-2" />
      <div className="flex justify-between font-semibold">
        <span>Total</span>
        <PriceTag value={totalPrice} className="text-blue-600 font-bold" />
      </div>
      <Link href="/checkout" className="block mt-4">
        <Button type="primary" block size="large" disabled={totalItems === 0}>
          Finalizar Compra
        </Button>
      </Link>
    </div>
  );
}
