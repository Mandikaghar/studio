
import { ScrollArea } from '@/components/ui/scroll-area';
import OrderSummary from '@/components/order/order-summary';


export default function OrderPage() {
  return (
    <ScrollArea className="h-screen">
      <div className="h-full p-4 md:p-8">
        <header className="mb-8">
          <h1 className="text-3xl font-bold font-headline">Create New Order</h1>
          <p className="text-muted-foreground">
            Add items and customer details, then send the order to the kitchen.
          </p>
        </header>
        <OrderSummary />
      </div>
    </ScrollArea>
  );
}
