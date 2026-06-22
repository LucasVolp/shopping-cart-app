'use client';

import { Radio } from 'antd';
import type { Category } from '@/types';

interface CategoryFilterProps {
  categories: Category[];
  selectedId: string | null;
  onChange: (id: string | null) => void;
}

export default function CategoryFilter({
  categories,
  selectedId,
  onChange,
}: CategoryFilterProps) {
  return (
    <div className="mb-6">
      <Radio.Group
        value={selectedId ?? 'all'}
        onChange={(e) => onChange(e.target.value === 'all' ? null : e.target.value)}
        buttonStyle="solid"
      >
        <Radio.Button value="all">Todos</Radio.Button>
        {categories.map((cat) => (
          <Radio.Button key={cat.id} value={cat.id}>
            {cat.name}
          </Radio.Button>
        ))}
      </Radio.Group>
    </div>
  );
}
