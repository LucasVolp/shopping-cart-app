import { getProducts } from '@/services/products';
import { getCategories } from '@/services/categories';
import ProductListing from '@/components/product/ProductListing';

export default async function HomePage({
  searchParams,
}: {
  searchParams: Promise<{ search?: string }>;
}) {
  const { search } = await searchParams;
  const [products, categories] = await Promise.all([
    getProducts(search ? { search } : undefined),
    getCategories(),
  ]);
  return <ProductListing initialProducts={products} categories={categories} />;
}
