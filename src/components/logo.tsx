import { Globe } from 'lucide-react';

export function Logo() {
  return (
    <div className="flex items-center gap-2.5 font-bold font-headline text-primary">
      <div className="bg-primary text-primary-foreground rounded-full p-1.5">
        <Globe className="h-5 w-5" />
      </div>
      <span className="text-xl tracking-tight">GlobalWholesale</span>
    </div>
  );
}
