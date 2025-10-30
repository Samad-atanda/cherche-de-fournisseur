"use client";

import { useState, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Label } from '@/components/ui/label';
import { Checkbox } from '@/components/ui/checkbox';
import { Slider } from '@/components/ui/slider';
import { type Category, type Wholesaler } from '@/lib/types';
import { Button } from '@/components/ui/button';

interface ProductFiltersProps {
  categories: Category[];
  wholesalers: Wholesaler[];
  onFilterChange: (filters: {
    categories: string[];
    wholesalers: string[];
    priceRange: [number, number];
  }) => void;
}

const MAX_PRICE = 2000;

export function ProductFilters({ categories, wholesalers, onFilterChange }: ProductFiltersProps) {
  const [selectedCategories, setSelectedCategories] = useState<string[]>([]);
  const [selectedWholesalers, setSelectedWholesalers] = useState<string[]>([]);
  const [priceRange, setPriceRange] = useState<[number, number]>([0, MAX_PRICE]);

  useEffect(() => {
    const handler = setTimeout(() => {
      onFilterChange({
        categories: selectedCategories,
        wholesalers: selectedWholesalers,
        priceRange,
      });
    }, 300);

    return () => clearTimeout(handler);
  }, [selectedCategories, selectedWholesalers, priceRange, onFilterChange]);
  
  const handleCategoryChange = (categoryId: string) => {
    setSelectedCategories(prev =>
      prev.includes(categoryId)
        ? prev.filter(id => id !== categoryId)
        : [...prev, categoryId]
    );
  };

  const handleWholesalerChange = (wholesalerId: string) => {
    setSelectedWholesalers(prev =>
      prev.includes(wholesalerId)
        ? prev.filter(id => id !== wholesalerId)
        : [...prev, wholesalerId]
    );
  };
  
  const resetFilters = () => {
    setSelectedCategories([]);
    setSelectedWholesalers([]);
    setPriceRange([0, MAX_PRICE]);
  };

  return (
    <Card>
      <CardHeader className="flex flex-row items-center justify-between">
        <CardTitle>Filters</CardTitle>
        <Button variant="ghost" size="sm" onClick={resetFilters}>Reset</Button>
      </CardHeader>
      <CardContent className="space-y-6">
        <div>
          <h4 className="font-semibold mb-3">Category</h4>
          <div className="space-y-2">
            {categories.map(category => (
              <div key={category.id} className="flex items-center space-x-2">
                <Checkbox
                  id={`cat-${category.id}`}
                  checked={selectedCategories.includes(category.id)}
                  onCheckedChange={() => handleCategoryChange(category.id)}
                />
                <Label htmlFor={`cat-${category.id}`} className="font-normal cursor-pointer">{category.name}</Label>
              </div>
            ))}
          </div>
        </div>
        <div>
          <h4 className="font-semibold mb-3">Wholesaler</h4>
          <div className="space-y-2">
            {wholesalers.map(wholesaler => (
              <div key={wholesaler.id} className="flex items-center space-x-2">
                <Checkbox
                  id={`wh-${wholesaler.id}`}
                  checked={selectedWholesalers.includes(wholesaler.id)}
                  onCheckedChange={() => handleWholesalerChange(wholesaler.id)}
                />
                <Label htmlFor={`wh-${wholesaler.id}`} className="font-normal cursor-pointer">{wholesaler.name}</Label>
              </div>
            ))}
          </div>
        </div>
        <div>
          <h4 className="font-semibold mb-3">Price Range</h4>
          <Slider
            value={priceRange}
            onValueChange={(value) => setPriceRange(value as [number, number])}
            max={MAX_PRICE}
            step={50}
          />
          <div className="flex justify-between text-sm text-muted-foreground mt-2">
            <span>${priceRange[0]}</span>
            <span>${priceRange[1]}</span>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
