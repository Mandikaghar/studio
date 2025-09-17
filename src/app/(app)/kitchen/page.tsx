import { ScrollArea } from '@/components/ui/scroll-area';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';

// Mock data for demonstration purposes
const mockOrders = [
  {
    id: 'ORD-001',
    type: 'Dine-In',
    table: '5',
    timestamp: '2 mins ago',
    items: [
      { name: 'Chicken Mandi', quantity: 2, note: 'Extra spicy' },
      { name: 'Hummus Platter', quantity: 1, note: null },
    ],
    status: 'New',
  },
  {
    id: 'ORD-002',
    type: 'Takeaway',
    customer: 'Ankit S.',
    timestamp: '5 mins ago',
    items: [
        { name: 'Mutton Biryani', quantity: 1, note: null },
        { name: 'Chicken Shawarma Wrap', quantity: 2, note: 'No garlic sauce' },
    ],
    status: 'Preparing',
  },
  {
    id: 'ORD-003',
    type: 'Dine-In',
    table: '2',
    timestamp: '8 mins ago',
    items: [{ name: 'Full Grilled Chicken', quantity: 1, note: null }],
    status: 'Ready',
  },
];

const OrderCard = ({ order }: { order: (typeof mockOrders)[0] }) => {
    const getStatusColor = (status: string) => {
        switch (status) {
            case 'New': return 'bg-blue-500';
            case 'Preparing': return 'bg-yellow-500';
            case 'Ready': return 'bg-green-500';
            default: return 'bg-gray-500';
        }
    }
  return (
    <Card className="w-full max-w-sm flex-shrink-0">
      <CardHeader className="flex-row items-center justify-between space-y-0 pb-2">
        <CardTitle className="text-lg font-bold">
          {order.type === 'Dine-In' ? `Table ${order.table}` : 'Takeaway'}
        </CardTitle>
        <Badge variant="outline">{order.timestamp}</Badge>
      </CardHeader>
      <CardContent>
        <div className="space-y-3">
            {order.items.map((item, index) => (
                <div key={index} className="border-b pb-2 last:border-b-0">
                    <p className="font-semibold">
                        <span className="text-primary mr-2">{item.quantity}x</span> 
                        {item.name}
                    </p>
                    {item.note && (
                        <p className="text-sm text-muted-foreground pl-5">
                           &bull; {item.note}
                        </p>
                    )}
                </div>
            ))}
        </div>
         <div className="mt-4 flex flex-col gap-2">
            {order.status === 'New' && (
                <Button>Confirm Order</Button>
            )}
            {order.status === 'Preparing' && (
                 <Button>Mark as Ready</Button>
            )}
             {order.status === 'Ready' && (
                 <Button variant="secondary" disabled>Waiting for Pickup</Button>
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
                <div className="flex gap-6 overflow-x-auto pb-4">
                    {mockOrders.map((order) => (
                        <OrderCard key={order.id} order={order} />
                    ))}
                </div>
            </div>
        </ScrollArea>
      </div>
  );
}
