
'use client';

import { DollarSign, ShoppingBag, Utensils, User as UserIcon, Printer } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import { Badge } from '@/components/ui/badge';
import {
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
} from '@/components/ui/chart';
import { Bar, BarChart, CartesianGrid, XAxis, Pie, PieChart, Cell } from 'recharts';
import { useOrder, type KitchenOrder, type OrderStatus } from '@/context/order-context';
import { useState } from 'react';
import BillModal from '@/components/order/bill-modal';
import { Button } from '@/components/ui/button';

// Mock Data
const summaryData = {
  totalRevenue: 48550,
  totalOrders: 112,
  dineInOrders: 78,
  takeawayOrders: 34,
};

const salesByCategoryData = [
  { category: 'Starters', sales: 8500 },
  { category: 'Main Course', sales: 25500 },
  { category: 'Grills & Wraps', sales: 9550 },
  { category: 'Desserts', sales: 5000 },
];

const paymentMethodsData = [
  { name: 'Cash', value: 20200 },
  { name: 'BharatPe (UPI)', value: 25350 },
  { name: 'Due', value: 3000 },
];
const PIE_COLORS = ['hsl(var(--chart-1))', 'hsl(var(--chart-2))', 'hsl(var(--chart-3))'];

const getStatusColor = (status: OrderStatus) => {
    switch (status) {
        case 'Delivered':
            return 'bg-gray-500/20 text-gray-500 border-gray-500/30';
        case 'Ready':
            return 'bg-green-500/20 text-green-500 border-green-500/30';
        case 'Confirmed':
             return 'bg-purple-500/20 text-purple-500 border-purple-500/30';
        case 'Preparing':
            return 'bg-yellow-500/20 text-yellow-500 border-yellow-500/30';
        case 'New':
             return 'bg-blue-500/20 text-blue-500 border-blue-500/30';
        default:
            return 'bg-gray-500/20 text-gray-500 border-gray-500/30';
    }
};

export default function DashboardPage() {
  const { kitchenOrders } = useOrder();
  const [selectedOrder, setSelectedOrder] = useState<KitchenOrder | null>(null);
  const [isBillModalOpen, setIsBillModalOpen] = useState(false);

  const handleGenerateBill = (order: KitchenOrder) => {
    setSelectedOrder(order);
    setIsBillModalOpen(true);
  }

  const activeOrders = kitchenOrders.filter(o => o.status !== 'Delivered' && o.status !== 'Cancelled');

  return (
    <>
    <div className="flex-1 space-y-4 p-4 md:p-8 pt-6">
       <header className="mb-8">
          <h1 className="text-3xl font-bold font-headline">Manager Dashboard</h1>
          <p className="text-muted-foreground">
            A quick overview of today's restaurant performance.
          </p>
        </header>

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Revenue</CardTitle>
            <DollarSign className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">₹{summaryData.totalRevenue.toLocaleString()}</div>
            <p className="text-xs text-muted-foreground">+20.1% from last month</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Active Orders</CardTitle>
            <ShoppingBag className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">+{activeOrders.length}</div>
             <p className="text-xs text-muted-foreground">{kitchenOrders.length} total orders today</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Dine-In</CardTitle>
            <Utensils className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">+{kitchenOrders.filter(o => o.orderType === 'dine-in').length}</div>
            <p className="text-xs text-muted-foreground">Today's Dine-in Orders</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Takeaway</CardTitle>
            <UserIcon className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">+{kitchenOrders.filter(o => o.orderType === 'takeaway').length}</div>
            <p className="text-xs text-muted-foreground">Today's Takeaway Orders</p>
          </CardContent>
        </Card>
      </div>

       <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-7">
        <Card className="lg:col-span-4">
          <CardHeader>
            <CardTitle>Sales by Category</CardTitle>
          </CardHeader>
          <CardContent className="pl-2">
             <ChartContainer config={{}} className="h-[300px] w-full">
              <BarChart data={salesByCategoryData} accessibilityLayer>
                <CartesianGrid vertical={false} />
                <XAxis
                  dataKey="category"
                  tickLine={false}
                  tickMargin={10}
                  axisLine={false}
                />
                <ChartTooltip
                  cursor={false}
                  content={<ChartTooltipContent indicator="dot" />}
                />
                <Bar dataKey="sales" fill="var(--color-primary)" radius={8} />
              </BarChart>
            </ChartContainer>
          </CardContent>
        </Card>
        <Card className="lg:col-span-3">
          <CardHeader>
            <CardTitle>Payment Methods</CardTitle>
          </CardHeader>
          <CardContent>
             <ChartContainer config={{}} className="h-[300px] w-full">
                <PieChart>
                    <ChartTooltip content={<ChartTooltipContent hideLabel />} />
                    <Pie data={paymentMethodsData} dataKey="value" nameKey="name" innerRadius={60} strokeWidth={5}>
                         {paymentMethodsData.map((entry, index) => (
                            <Cell key={`cell-${index}`} fill={PIE_COLORS[index % PIE_COLORS.length]} />
                        ))}
                    </Pie>
                </PieChart>
             </ChartContainer>
          </CardContent>
        </Card>
       </div>

        <Card>
        <CardHeader>
          <CardTitle>Live Orders</CardTitle>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Order ID</TableHead>
                <TableHead>Type</TableHead>
                <TableHead>Details</TableHead>
                <TableHead>Status</TableHead>
                <TableHead className="text-right">Amount</TableHead>
                <TableHead className="text-center">Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {kitchenOrders.length === 0 ? (
                 <TableRow>
                    <TableCell colSpan={6} className="h-24 text-center">
                        No orders have been sent to the kitchen yet today.
                    </TableCell>
                </TableRow>
              ) : (
                  kitchenOrders.map((order) => (
                    <TableRow key={order.id}>
                      <TableCell className="font-medium">{order.id.substring(0, 8)}...</TableCell>
                      <TableCell>{order.orderType === 'dine-in' ? 'Dine-In' : 'Takeaway'}</TableCell>
                      <TableCell>
                        {order.orderType === 'dine-in' ? `Table ${order.tableNumber}` : order.customerName}
                      </TableCell>
                      <TableCell>
                        <Badge variant="outline" className={getStatusColor(order.status)}>{order.status}</Badge>
                      </TableCell>
                      <TableCell className="text-right">₹{order.total.toLocaleString()}</TableCell>
                      <TableCell className="text-center">
                          <Button 
                            variant="outline"
                            size="sm"
                            onClick={() => handleGenerateBill(order)}
                            disabled={order.status === 'Delivered'}
                          >
                            <Printer className="mr-2 h-4 w-4" /> Bill / Settle
                          </Button>
                      </TableCell>
                    </TableRow>
                  ))
              )}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
    <BillModal isOpen={isBillModalOpen} onOpenChange={setIsBillModalOpen} order={selectedOrder} />
    </>
  );
}
