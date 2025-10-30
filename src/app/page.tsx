"use client";

import { useState } from 'react';
import { ProductFilters } from '@/components/products/product-filters';
import { ProductGrid } from '@/components/products/product-grid';
import { products, categories, wholesalers } from '@/lib/data';
import { type Product } from '@/lib/types';
import { Input } from '@/components/ui/input';
import { Search } from 'lucide-react';

export default function Home() {
  const [searchTerm, setSearchTerm] = useState('');
  const [filters, setFilters] = useState<{
    categories: string[];
    wholesalers: string[];
    priceRange: [number, number];
  }>({
    categories: [],
    wholesalers: [],
    priceRange: [0, 2000],
  });

  const filteredProducts = products.filter((product: Product) => {
    const wholesaler = wholesalers.find(w => w.id === product.wholesalerId);
    return (
      product.name.toLowerCase().includes(searchTerm.toLowerCase()) &&
      (filters.categories.length === 0 || filters.categories.includes(product.categoryId)) &&
      (filters.wholesalers.length === 0 || filters.wholesalers.includes(product.wholesalerId)) &&
      product.price >= filters.priceRange[0] &&
      product.price <= filters.priceRange[1]
    );
  });

  return (
    <div className="flex flex-col">
      <header className="p-6 md:p-8 border-b">
        <div className="max-w-7xl mx-auto">
          <h1 className="text-3xl md:text-4xl font-bold font-headline text-primary">Products</h1>
          <p className="text-muted-foreground mt-2">Browse our global catalog of wholesale products.</p>
           <div className="relative mt-6 max-w-md">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
            <Input 
              placeholder="Search products..."
              className="pl-10"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>
        </div>
      </header>
      <main className="p-6 md:p-8 max-w-7xl mx-auto w-full">
        <div className="grid grid-cols-1 lg:grid-cols-4 lg:gap-8">
          <aside className="lg:col-span-1 mb-8 lg:mb-0">
            <ProductFilters 
              categories={categories} 
              wholesalers={wholesalers} 
              onFilterChange={setFilters} 
            />
          </aside>
          <div className="lg:col-span-3">
            <ProductGrid products={filteredProducts} />
          </div>
        </div>
      </main>
    </div>
  );
}
