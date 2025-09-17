'use client';

import { useState } from 'react';
import { WandSparkles } from 'lucide-react';
import { handleGenerateReport } from '@/app/actions';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Textarea } from '@/components/ui/textarea';
import { useToast } from '@/hooks/use-toast';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import { Skeleton } from '../ui/skeleton';

const sampleSalesData = `Total Sales: ₹25,500
Sales by Category:
- Main Course: ₹15,000 (Chicken Mandi was the bestseller)
- Starters: ₹5,500 (Hummus platters are popular)
- Grills & Wraps: ₹3,000
- Desserts: ₹2,000 (Kunafa sales are steady)
Payment Methods:
- Cash: ₹10,200
- BharatPe (UPI): ₹14,300
- Due: ₹1,000
Dine-in vs Takeaway:
- Dine-in: 70%
- Takeaway: 30%
Peak Hours: 8:00 PM - 10:00 PM
`;

export default function ReportGenerator() {
  const [isLoading, setIsLoading] = useState(false);
  const [report, setReport] = useState('');
  const [salesData, setSalesData] = useState(sampleSalesData);
  const { toast } = useToast();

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
          <CardTitle>Sales Data Input</CardTitle>
          <CardDescription>
            Enter the sales data for the day. Sample data is pre-filled.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <Textarea
            value={salesData}
            onChange={(e) => setSalesData(e.target.value)}
            rows={15}
            className="font-code text-sm"
          />
        </CardContent>
      </Card>
      <div className="space-y-4">
        <Button onClick={onGenerate} disabled={isLoading || !salesData} size="lg">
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
