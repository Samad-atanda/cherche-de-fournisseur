import { products, wholesalers } from '@/lib/data';
import { notFound } from 'next/navigation';
import Image from 'next/image';
import { ProductTranslation } from '@/components/products/product-translation';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { ArrowLeft, ShoppingCart, Briefcase, Tag, Layers, Home } from 'lucide-react';
import Link from 'next/link';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { Carousel, CarouselContent, CarouselItem, CarouselNext, CarouselPrevious } from '@/components/ui/carousel';

export default function ProductDetailPage({ params }: { params: { id: string } }) {
  const product = products.find(p => p.id === params.id);
  if (!product) notFound();

  const wholesaler = wholesalers.find(w => w.id === product.wholesalerId);
  const productImages = product.imageIds.map(id => PlaceHolderImages.find(img => img.id === id)).filter(Boolean);

  return (
    <div className="p-4 md:p-8">
      <div className="max-w-6xl mx-auto">
        <Button asChild variant="ghost" className="mb-4">
          <Link href="/">
            <ArrowLeft className="mr-2 h-4 w-4" />
            Back to Products
          </Link>
        </Button>

        <div className="grid md:grid-cols-2 gap-8 lg:gap-12">
          <div>
            <Carousel className="w-full">
              <CarouselContent>
                {productImages.map((image, index) => image && (
                  <CarouselItem key={index}>
                    <Card className="overflow-hidden">
                      <CardContent className="p-0 aspect-[3/2] relative">
                        <Image
                          src={image.imageUrl}
                          alt={`${product.name} image ${index + 1}`}
                          fill
                          className="object-cover"
                          data-ai-hint={image.imageHint}
                        />
                      </CardContent>
                    </Card>
                  </CarouselItem>
                ))}
              </CarouselContent>
              <CarouselPrevious className="left-2" />
              <CarouselNext className="right-2" />
            </Carousel>
          </div>

          <div className="flex flex-col gap-6">
            <div className="space-y-2">
              <h1 className="text-3xl md:text-4xl font-bold font-headline">{product.name}</h1>
              <p className="text-2xl font-semibold text-primary">
                {product.price.toLocaleString('en-US', { style: 'currency', currency: product.currency })}
                <span className="text-sm text-muted-foreground"> / unit</span>
              </p>
            </div>
            
            <Card>
              <CardContent className="p-6 space-y-4">
                <div className="flex items-center gap-2">
                  <Tag className="h-5 w-5 text-muted-foreground" />
                  <span className="font-semibold">Category:</span>
                  <Badge variant="secondary">{product.categoryId.toUpperCase()}</Badge>
                </div>
                 <div className="flex items-center gap-2">
                  <Layers className="h-5 w-5 text-muted-foreground" />
                  <span className="font-semibold">In Stock:</span>
                  <span>{product.stock.toLocaleString()} units</span>
                </div>
                {wholesaler && (
                   <div className="flex items-center gap-2">
                    <Briefcase className="h-5 w-5 text-muted-foreground" />
                    <span className="font-semibold">Wholesaler:</span>
                    <Button variant="link" asChild className="p-0 h-auto">
                        <Link href={`/wholesalers/${wholesaler.id}`}>{wholesaler.name}</Link>
                    </Button>
                  </div>
                )}
              </CardContent>
            </Card>

            <Button size="lg" className="w-full">
              <ShoppingCart className="mr-2 h-5 w-5" />
              Place Wholesale Order
            </Button>
            
            <ProductTranslation description={product.description} />
          </div>
        </div>
      </div>
    </div>
  );
}
