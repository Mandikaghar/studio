
'use client';

import { useOrder } from '@/context/order-context';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { useToast } from '@/hooks/use-toast';
import { CircleDollarSign, CheckCircle } from 'lucide-react';
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog"


export default function DuePaymentsPage() {
  const { duePayments, updateDuePaymentStatus } = useOrder();
  const { toast } = useToast();

  const handleMarkAsPaid = (id: string) => {
    updateDuePaymentStatus(id, 'paid');
    toast({
      title: 'Payment Updated',
      description: 'The due amount has been successfully marked as paid.',
    });
  };

  const unpaidPayments = duePayments.filter(p => p.status === 'unpaid');
  const paidPayments = duePayments.filter(p => p.status === 'paid');


  return (
    <div className="p-4 md:p-8">
      <header className="mb-8">
        <h1 className="text-3xl font-bold font-headline">Due Payments Management</h1>
        <p className="text-muted-foreground">
          Track and settle outstanding customer payments.
        </p>
      </header>
      
      <div className="space-y-8">
        <Card>
            <CardHeader>
                <CardTitle>Outstanding Payments</CardTitle>
                <CardDescription>These are payments that are yet to be collected from customers.</CardDescription>
            </CardHeader>
            <CardContent>
                 <Table>
                    <TableHeader>
                    <TableRow>
                        <TableHead>Customer</TableHead>
                        <TableHead>Phone</TableHead>
                        <TableHead>Date</TableHead>
                        <TableHead>Status</TableHead>
                        <TableHead className="text-right">Amount</TableHead>
                        <TableHead className="text-right">Action</TableHead>
                    </TableRow>
                    </TableHeader>
                    <TableBody>
                    {unpaidPayments.length === 0 ? (
                        <TableRow>
                            <TableCell colSpan={6} className="h-24 text-center">
                                No outstanding payments.
                            </TableCell>
                        </TableRow>
                    ) : (
                        unpaidPayments.map((payment) => (
                            <TableRow key={payment.id}>
                            <TableCell className="font-medium">{payment.customerName}</TableCell>
                            <TableCell>{payment.customerPhone}</TableCell>
                            <TableCell>{new Date(payment.date).toLocaleDateString()}</TableCell>
                            <TableCell>
                                <Badge variant="destructive">Unpaid</Badge>
                            </TableCell>
                            <TableCell className="text-right">₹{payment.amount.toFixed(2)}</TableCell>
                            <TableCell className="text-right">
                               <AlertDialog>
                                  <AlertDialogTrigger asChild>
                                    <Button size="sm">
                                        <CircleDollarSign className="mr-2" /> Mark as Paid
                                    </Button>
                                  </AlertDialogTrigger>
                                  <AlertDialogContent>
                                    <AlertDialogHeader>
                                      <AlertDialogTitle>Confirm Payment</AlertDialogTitle>
                                      <AlertDialogDescription>
                                        Are you sure you want to mark this payment of ₹{payment.amount.toFixed(2)} for {payment.customerName} as paid? This action cannot be undone.
                                      </AlertDialogDescription>
                                    </AlertDialogHeader>
                                    <AlertDialogFooter>
                                      <AlertDialogCancel>Cancel</AlertDialogCancel>
                                      <AlertDialogAction onClick={() => handleMarkAsPaid(payment.id)}>
                                        Confirm
                                      </AlertDialogAction>
                                    </AlertDialogFooter>
                                  </AlertDialogContent>
                                </AlertDialog>
                            </TableCell>
                            </TableRow>
                        ))
                    )}
                    </TableBody>
                </Table>
            </CardContent>
        </Card>
        
        <Card>
            <CardHeader>
                <CardTitle>Paid History</CardTitle>
                <CardDescription>These are due payments that have been successfully settled.</CardDescription>
            </CardHeader>
            <CardContent>
                 <Table>
                    <TableHeader>
                    <TableRow>
                        <TableHead>Customer</TableHead>
                        <TableHead>Phone</TableHead>
                        <TableHead>Original Date</TableHead>
                        <TableHead>Paid Date</TableHead>
                        <TableHead>Status</TableHead>
                        <TableHead className="text-right">Amount</TableHead>
                    </TableRow>
                    </TableHeader>
                    <TableBody>
                    {paidPayments.length === 0 ? (
                         <TableRow>
                            <TableCell colSpan={6} className="h-24 text-center">
                                No paid payment history.
                            </TableCell>
                        </TableRow>
                    ) : (
                        paidPayments.map((payment) => (
                            <TableRow key={payment.id}>
                            <TableCell className="font-medium">{payment.customerName}</TableCell>
                            <TableCell>{payment.customerPhone}</TableCell>
                            <TableCell>{new Date(payment.date).toLocaleDateString()}</TableCell>
                            <TableCell>{payment.paidDate ? new Date(payment.paidDate).toLocaleDateString() : 'N/A'}</TableCell>
                            <TableCell>
                                <Badge className="bg-green-500/20 text-green-700 border-green-500/30">
                                    <CheckCircle className="mr-1 h-3 w-3" /> Paid
                                </Badge>
                            </TableCell>
                            <TableCell className="text-right">₹{payment.amount.toFixed(2)}</TableCell>
                            </TableRow>
                        ))
                    )}
                    </TableBody>
                </Table>
            </CardContent>
        </Card>
      </div>
    </div>
  );
}
