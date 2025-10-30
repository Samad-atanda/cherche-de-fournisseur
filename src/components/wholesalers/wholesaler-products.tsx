import { ProductCard } from '@/components/products/product-card';
import { type Product } from '@/lib/types';
import { products as allProducts } from '@/lib/data';

interface WholesalerProductsProps {
  wholesalerId: string;
}

export function WholesalerProducts({ wholesalerId }: WholesalerProductsProps) {
  const wholesalerProducts = allProducts.filter(p => p.wholesalerId === wholesalerId);

  if (wholesalerProducts.length === 0) {
    return <p className="text-muted-foreground">This wholesaler has no products listed.</p>;
  }

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
      {wholesalerProducts.map((product: Product) => (
        <ProductCard key={product.id} product={product} />
      ))}
    </div>
  );
}
