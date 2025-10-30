import { OrdersTable } from '@/components/orders/orders-table';
import { orders } from '@/lib/data';

export default function OrdersPage() {
  return (
    <div className="flex flex-col">
      <header className="p-6 md:p-8 border-b">
        <div className="max-w-7xl mx-auto">
          <h1 className="text-3xl md:text-4xl font-bold font-headline text-primary">Order Management</h1>
          <p className="text-muted-foreground mt-2">View and manage all wholesale orders.</p>
        </div>
      </header>
      <main className="p-6 md:p-8 max-w-7xl mx-auto w-full">
        <OrdersTable orders={orders} />
      </main>
    </div>
  );
}
