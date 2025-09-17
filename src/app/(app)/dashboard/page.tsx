
'use client';

import { DollarSign, ShoppingBag, Utensils, User as UserIcon } from 'lucide-react';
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


const recentOrders = [
    { id: 'ORD-098', type: 'Dine-In', table: '8', status: 'Delivered', total: 1250 },
    { id: 'ORD-097', type: 'Takeaway', customer: 'Rohan', status: 'Ready', total: 850 },
    { id: 'ORD-096', type: 'Dine-In', table: '3', status: 'Preparing', total: 2400 },
    { id: 'ORD-095', type: 'Dine-In', table: '11', status: 'Delivered', total: 600 },
    { id: 'ORD-094', type: 'Takeaway', customer: 'Priya', status: 'Picked Up', total: 180 },
];

const getStatusColor = (status: string) => {
    switch (status) {
        case 'Delivered':
        case 'Picked Up':
            return 'bg-green-500/20 text-green-500 border-green-500/30';
        case 'Ready':
            return 'bg-yellow-500/20 text-yellow-500 border-yellow-500/30';
        case 'Preparing':
            return 'bg-blue-500/20 text-blue-500 border-blue-500/30';
        default:
            return 'bg-gray-500/20 text-gray-500 border-gray-500/30';
    }
};

export default function DashboardPage() {
  return (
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
            <CardTitle className="text-sm font-medium">Total Orders</CardTitle>
            <ShoppingBag className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">+{summaryData.totalOrders}</div>
             <p className="text-xs text-muted-foreground">+18.1% from last month</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Dine-In</CardTitle>
            <Utensils className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">+{summaryData.dineInOrders}</div>
            <p className="text-xs text-muted-foreground">70% of all orders</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Takeaway</CardTitle>
            <UserIcon className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">+{summaryData.takeawayOrders}</div>
            <p className="text-xs text-muted-foreground">30% of all orders</p>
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
          <CardTitle>Recent Orders</CardTitle>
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
              </TableRow>
            </TableHeader>
            <TableBody>
              {recentOrders.map((order) => (
                <TableRow key={order.id}>
                  <TableCell className="font-medium">{order.id}</TableCell>
                  <TableCell>{order.type}</TableCell>
                  <TableCell>
                    {order.type === 'Dine-In' ? `Table ${order.table}` : order.customer}
                  </TableCell>
                  <TableCell>
                    <Badge variant="outline" className={getStatusColor(order.status)}>{order.status}</Badge>
                  </TableCell>
                  <TableCell className="text-right">₹{order.total.toLocaleString()}</TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  );
}
