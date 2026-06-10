import { Empty } from 'antd';

interface EmptyStateProps {
  description?: string;
}

export default function EmptyState({ description }: EmptyStateProps) {
  return (
    <div className="flex justify-center py-16">
      <Empty description={description ?? 'Nenhum item encontrado'} />
    </div>
  );
}
