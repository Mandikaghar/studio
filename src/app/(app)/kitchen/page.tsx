
'use client';

import { useOrder, type KitchenOrder, type OrderStatus } from '@/context/order-context';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { formatDistanceToNow } from 'date-fns';

const getNextStatus = (currentStatus: OrderStatus): OrderStatus | null => {
    switch (currentStatus) {
        case 'New': return 'Confirmed';
        case 'Confirmed': return 'Preparing';
        case 'Preparing': return 'Ready';
        default: return null;
    }
}

const getStatusColor = (status: OrderStatus) => {
    switch (status) {
        case 'New': return 'bg-blue-500 hover:bg-blue-600';
        case 'Confirmed': return 'bg-purple-500 hover:bg-purple-600';
        case 'Preparing': return 'bg-yellow-500 hover:bg-yellow-600 text-black';
        case 'Ready': return 'bg-green-500 hover:bg-green-600';
        case 'Delivered': return 'bg-gray-700';
        case 'Cancelled': return 'bg-red-600';
        default: return 'bg-gray-500';
    }
}

const OrderCard = ({ order }: { order: KitchenOrder }) => {
    const { updateKitchenOrderStatus } = useOrder();

    const handleUpdateStatus = () => {
        const nextStatus = getNextStatus(order.status);
        if(nextStatus) {
            updateKitchenOrderStatus(order.id, nextStatus);
        }
    }

    const nextStatus = getNextStatus(order.status);
    
    return (
        <Card className="w-full max-w-sm flex-shrink-0">
        <CardHeader className="flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-lg font-bold">
            {order.orderType === 'dine-in' ? `Table ${order.tableNumber}` : `Takeaway: ${order.customerName.split(' ')[0]}`}
            </CardTitle>
            <Badge variant="outline">{formatDistanceToNow(order.timestamp, { addSuffix: true })}</Badge>
        </CardHeader>
        <CardContent>
            <div className="space-y-3">
                {order.items.map((item, index) => (
                    <div key={index} className="border-b pb-2 last:border-b-0">
                        <p className="font-semibold">
                            <span className="text-primary mr-2">{item.quantity}x</span> 
                            {item.menuItem.name}
                        </p>
                        {/* Notes can be added in a future update */}
                    </div>
                ))}
            </div>
            <div className="mt-4 flex flex-col gap-2">
                {nextStatus ? (
                    <Button onClick={handleUpdateStatus}>Mark as {nextStatus}</Button>
                ) : (
                    <Button variant="secondary" disabled>
                        {order.status === 'Ready' ? 'Waiting for Pickup' : 'Order Complete'}
                    </Button>
                )}
            </div>
            <div className="mt-4 flex items-center justify-center">
                <Badge className={`text-white ${getStatusColor(order.status)}`}>{order.status}</Badge>
            </div>
        </CardContent>
        </Card>
    );
};


export default function KitchenPage() {
  const { kitchenOrders } = useOrder();
  
  const activeOrders = kitchenOrders.filter(o => o.status !== 'Delivered' && o.status !== 'Cancelled');

  return (
      <div className="h-screen flex flex-col">
        <header className="p-4 md:p-6 border-b">
            <h1 className="text-3xl font-bold font-headline">Kitchen Order Display</h1>
            <p className="text-muted-foreground">
                Live orders from waiters and service staff.
            </p>
        </header>
        <ScrollArea className="flex-1 bg-muted/40">
            <div className="p-4 md:p-6">
                 {activeOrders.length === 0 ? (
                    <div className="flex items-center justify-center h-96">
                        <p className="text-muted-foreground text-lg">No active orders.</p>
                    </div>
                 ) : (
                    <div className="flex gap-6 overflow-x-auto pb-4">
                        {activeOrders.sort((a, b) => a.timestamp.getTime() - b.timestamp.getTime()).map((order) => (
                            <OrderCard key={order.id} order={order} />
                        ))}
                    </div>
                 )}
            </div>
        </ScrollArea>
      </div>
  );
}
