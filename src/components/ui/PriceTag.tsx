import { formatCurrency } from '@/lib/formatters';

interface PriceTagProps {
  value: number;
  className?: string;
}

export default function PriceTag({ value, className }: PriceTagProps) {
  return <span className={className ?? 'font-semibold text-blue-600'}>{formatCurrency(value)}</span>;
}
