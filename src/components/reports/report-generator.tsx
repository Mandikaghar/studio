
'use client';

import { useState, useEffect } from 'react';
import { WandSparkles } from 'lucide-react';
import { handleGenerateReport } from '@/app/actions';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { useToast } from '@/hooks/use-toast';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import { Skeleton } from '../ui/skeleton';
import { CompletedOrder } from '@/context/order-context';
import { Textarea } from '../ui/textarea';

function formatSalesData(orders: CompletedOrder[]): string {
  if (orders.length === 0) {
    return 'No sales data for today.';
  }

  const totalSales = orders.reduce((sum, order) => sum + order.total, 0);
  
  const salesByCategory: { [key: string]: { sales: number, items: string[] } } = {};
  orders.forEach(order => {
    order.items.forEach(item => {
      const category = item.menuItem.category;
      if (!salesByCategory[category]) {
        salesByCategory[category] = { sales: 0, items: [] };
      }
      const itemTotal = item.menuItem.price * item.quantity;
      salesByCategory[category].sales += itemTotal;
      salesByCategory[category].items.push(`${item.menuItem.name} (x${item.quantity})`);
    });
  });

  const paymentMethods: { [key: string]: number } = {};
  orders.forEach(order => {
    if (!paymentMethods[order.paymentMethod]) {
      paymentMethods[order.paymentMethod] = 0;
    }
    paymentMethods[order.paymentMethod] += order.total;
  });

  const orderTypes: { [key: string]: number } = {};
    orders.forEach(order => {
        if(!orderTypes[order.orderType]) {
            orderTypes[order.orderType] = 0;
        }
        orderTypes[order.orderType]++;
    });


  let reportString = `Total Sales: ₹${totalSales.toFixed(2)}\n\n`;
  
  reportString += 'Sales by Category:\n';
  for (const category in salesByCategory) {
    reportString += `- ${category}: ₹${salesByCategory[category].sales.toFixed(2)}\n`;
  }
  
  reportString += '\nPayment Methods:\n';
  for (const method in paymentMethods) {
    reportString += `- ${method.charAt(0).toUpperCase() + method.slice(1)}: ₹${paymentMethods[method].toFixed(2)}\n`;
  }

  reportString += '\nDine-in vs Takeaway:\n';
  for (const type in orderTypes) {
      reportString += `- ${type.charAt(0).toUpperCase() + type.slice(1)}: ${orderTypes[type]} orders\n`;
  }

  return reportString;
}


export default function ReportGenerator() {
  const [isLoading, setIsLoading] = useState(false);
  const [report, setReport] = useState('');
  const [salesData, setSalesData] = useState('');
  const { toast } = useToast();

  useEffect(() => {
    const COMPLETED_ORDERS_STORAGE_KEY = 'completed-orders';
    const savedOrdersRaw = localStorage.getItem(COMPLETED_ORDERS_STORAGE_KEY);
    if (savedOrdersRaw) {
        try {
            const allOrders: CompletedOrder[] = JSON.parse(savedOrdersRaw).map((o: any) => ({...o, date: new Date(o.date)}));
            const today = new Date().toDateString();
            const todaysOrders = allOrders.filter(o => o.date.toDateString() === today);
            const formattedData = formatSalesData(todaysOrders);
            setSalesData(formattedData);
        } catch (e) {
            console.error("Failed to parse orders for report", e);
            setSalesData("Error: Could not load sales data.");
        }
    } else {
        setSalesData("No completed orders found for today.");
    }
  }, []);

  const onGenerate = async () => {
    setIsLoading(true);
    setReport('');
    const result = await handleGenerateReport(salesData);
    if (result.success && result.summary) {
      setReport(result.summary);
    } else {
      toast({
        variant: 'destructive',
        title: 'Error generating report',
        description: result.error,
      });
    }
    setIsLoading(false);
  };

  return (
    <div className="grid lg:grid-cols-2 gap-8">
      <Card>
        <CardHeader>
          <CardTitle>Today's Sales Data</CardTitle>
          <CardDescription>
            This data is automatically compiled from today's completed orders.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <Textarea
            value={salesData}
            readOnly
            rows={15}
            className="font-code text-sm bg-muted/50"
          />
        </CardContent>
      </Card>
      <div className="space-y-4">
        <Button onClick={onGenerate} disabled={isLoading || !salesData || salesData.startsWith("No sales") || salesData.startsWith("Error")} size="lg">
          <WandSparkles className="mr-2 h-5 w-5" />
          {isLoading ? 'Generating...' : 'Generate AI Summary'}
        </Button>
        
        {isLoading && (
            <div className="space-y-2">
                <Skeleton className="h-4 w-1/4" />
                <Skeleton className="h-4 w-full" />
                <Skeleton className="h-4 w-full" />
                <Skeleton className="h-4 w-3/4" />
            </div>
        )}

        {report && (
          <Alert>
            <WandSparkles className="h-4 w-4" />
            <AlertTitle className="font-headline">AI Generated Report</AlertTitle>
            <AlertDescription>
                <p className="whitespace-pre-wrap text-foreground/90">
                    {report}
                </p>
            </AlertDescription>
          </Alert>
        )}
      </div>
    </div>
  );
}
