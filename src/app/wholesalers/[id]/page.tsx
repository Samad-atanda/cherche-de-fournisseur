import { wholesalers } from '@/lib/data';
import { notFound } from 'next/navigation';
import Image from 'next/image';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { ArrowLeft, Mail, Phone, MapPin } from 'lucide-react';
import Link from 'next/link';
import { WholesalerProducts } from '@/components/wholesalers/wholesaler-products';
import { PlaceHolderImages } from '@/lib/placeholder-images';

export default function WholesalerProfilePage({ params }: { params: { id: string } }) {
  const wholesaler = wholesalers.find(w => w.id === params.id);
  if (!wholesaler) notFound();

  const logoImage = PlaceHolderImages.find(img => img.id === wholesaler.logoId);

  return (
    <div className="flex flex-col">
      <header className="p-6 md:p-8 border-b bg-card">
        <div className="max-w-7xl mx-auto">
          <Button asChild variant="ghost" className="mb-4 -ml-4">
            <Link href="/">
              <ArrowLeft className="mr-2 h-4 w-4" />
              Back to Products
            </Link>
          </Button>

          <div className="flex flex-col md:flex-row items-start gap-6">
            {logoImage && (
              <div className="relative h-24 w-24 shrink-0 rounded-lg overflow-hidden border-2 border-primary shadow-md">
                <Image
                  src={logoImage.imageUrl}
                  alt={`${wholesaler.name} logo`}
                  fill
                  className="object-contain p-2"
                  data-ai-hint={logoImage.imageHint}
                />
              </div>
            )}
            <div className="space-y-1">
              <h1 className="text-3xl md:text-4xl font-bold font-headline text-primary">{wholesaler.name}</h1>
              <p className="text-lg text-muted-foreground">{wholesaler.description}</p>
              <p className="text-sm text-muted-foreground flex items-center gap-2 pt-2">
                <MapPin className="h-4 w-4" />
                {wholesaler.country}
              </p>
            </div>
          </div>
        </div>
      </header>

      <main className="p-6 md:p-8 max-w-7xl mx-auto w-full grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2">
          <h2 className="text-2xl font-bold font-headline mb-4">Product Catalog</h2>
          <WholesalerProducts wholesalerId={wholesaler.id} />
        </div>
        <aside className="lg:col-span-1">
          <Card>
            <CardHeader>
              <CardTitle>Contact Information</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4 text-sm">
              <div className="flex items-start gap-3">
                <Mail className="h-5 w-5 shrink-0 text-muted-foreground mt-0.5" />
                <div>
                  <h4 className="font-semibold">Email</h4>
                  <a href={`mailto:${wholesaler.contact.email}`} className="text-primary hover:underline">
                    {wholesaler.contact.email}
                  </a>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <Phone className="h-5 w-5 shrink-0 text-muted-foreground mt-0.5" />
                <div>
                  <h4 className="font-semibold">Phone</h4>
                  <p>{wholesaler.contact.phone}</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <MapPin className="h-5 w-5 shrink-0 text-muted-foreground mt-0.5" />
                <div>
                  <h4 className="font-semibold">Address</h4>
                  <p className="text-muted-foreground">{wholesaler.contact.address}</p>
                </div>
              </div>
            </CardContent>
          </Card>
        </aside>
      </main>
    </div>
  );
}
