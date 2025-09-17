import OrderSummary from '@/components/order/order-summary';
import { ScrollArea } from '@/components/ui/scroll-area';

export default function OrderPage() {
  return (
    <ScrollArea className="h-[calc(100vh-theme(spacing.4))]">
      <div className="h-full p-4 md:p-8">
        <header className="mb-8">
          <h1 className="text-3xl font-bold font-headline">Current Order</h1>
          <p className="text-muted-foreground">
            Manage items, customer details, and generate the bill.
          </p>
        </header>
        <OrderSummary />
      </div>
    </ScrollArea>
  );
}
