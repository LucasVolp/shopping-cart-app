'use client';

import { useState } from 'react';
import type { Category, Product } from '@/types';
import CategoryFilter from '@/components/layout/CategoryFilter';
import ProductCard from './ProductCard';
import EmptyState from '@/components/ui/EmptyState';

interface ProductGridProps {
  products: Product[];
  categories: Category[];
}

export default function ProductGrid({ products, categories }: ProductGridProps) {
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);

  const filtered = selectedCategory
    ? products.filter((p) => p.category.id === selectedCategory)
    : products;

  return (
    <div>
      <CategoryFilter
        categories={categories}
        selectedId={selectedCategory}
        onChange={setSelectedCategory}
      />
      {filtered.length === 0 ? (
        <EmptyState description="Nenhum produto encontrado nessa categoria" />
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
          {filtered.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      )}
    </div>
  );
}
