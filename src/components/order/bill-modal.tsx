
'use client';

import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogFooter,
  DialogDescription,
} from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { useOrder, type KitchenOrder } from '@/context/order-context';
import { Separator } from '@/components/ui/separator';
import { Printer, CookingPot, AlertTriangle } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';
import { useState, useEffect } from 'react';
import { Label } from '../ui/label';
import { RadioGroup, RadioGroupItem } from '../ui/radio-group';
import { Alert, AlertDescription } from '../ui/alert';

type BillModalProps = {
  isOpen: boolean;
  onOpenChange: (isOpen: boolean) => void;
  order: KitchenOrder | null;
};

export default function BillModal({ isOpen, onOpenChange, order }: BillModalProps) {
  const {
    addDuePayment,
    saveCompletedOrder,
    updateKitchenOrderStatus,
    removeOrderFromKitchen,
  } = useOrder();
  const { toast } = useToast();
  const [error, setError] = useState<string | null>(null);
  const [paymentMethod, setPaymentMethod] = useState<'cash' | 'bharatpe' | 'due'>('cash');
  
  useEffect(() => {
    // Reset state when modal opens or order changes
    if (isOpen) {
      setError(null);
      setPaymentMethod('cash');
    }
  }, [isOpen, order]);

  if (!order) return null;

  const subtotal = order.items.reduce((sum, item) => sum + item.menuItem.price * item.quantity, 0);
  const tax = subtotal * 0.05;
  const total = subtotal + tax;

  const handlePrint = () => {
    window.print();
  };
  
  const handleFinalizeAndClear = () => {
    setError(null);
    if (paymentMethod === 'due' && (!order.customerName)) {
        setError('Customer Name and Phone are required for due payments. Please add them via the order details.');
        return;
    }

    // This is a mock save. In a real app this would be an API call.
    const completedOrderContext = {
      id: order.id,
      items: order.items,
      total: total,
      paymentMethod,
      orderType: order.orderType,
      date: new Date(),
    };

    if (paymentMethod === 'due') {
        const duePayment = {
            id: `DUE-${Date.now()}`,
            customerName: order.customerName,
            customerPhone: '', // Phone number not in KitchenOrder yet
            amount: total,
            date: new Date(),
            status: 'unpaid' as const
        };
        addDuePayment(duePayment);
    }
    
    // In a real app, you would not call both. This is for local storage simulation.
    // saveCompletedOrder(completedOrderContext); // Need to adapt this function
    
    updateKitchenOrderStatus(order.id, 'Delivered');

    toast({
        title: "Order Finalized",
        description: `Payment marked as ${paymentMethod}. Order status updated to Delivered.`,
    });
    
    onOpenChange(false);
    
    // Optionally remove from kitchen view after a delay
    setTimeout(() => {
        removeOrderFromKitchen(order.id);
    }, 5000); 
  }

  const handleClose = () => {
    onOpenChange(false);
  }

  return (
    <Dialog open={isOpen} onOpenChange={handleClose}>
      <DialogContent className="max-w-md p-0">
        <div className="printable-area p-6">
          <DialogHeader className="text-center space-y-2 mb-4">
             <div className="mx-auto flex items-center gap-2">
                <CookingPot className="h-8 w-8 text-primary" />
                <h1 className="text-xl font-headline font-semibold">
                    Waah! Mandi Ka Ghar
                </h1>
             </div>
            <DialogTitle className="text-2xl font-bold">Arabian Restaurant</DialogTitle>
            <DialogDescription>
              Husnabad, Siddipet <br />
              Tax Invoice
            </DialogDescription>
          </DialogHeader>

          <div className="my-4 text-sm">
            <p><strong>Date:</strong> {new Date().toLocaleString()}</p>
             <p><strong>Order ID:</strong> {order.id}</p>
            {order.orderType === 'dine-in' ? (
              <p><strong>Table:</strong> {order.tableNumber || 'N/A'}</p>
            ) : (
              <p><strong>Customer:</strong> {order.customerName || 'N/A'}</p>
            )}
          </div>

          <Separator />

          <div className="my-4 space-y-2">
            <div className="grid grid-cols-12 font-bold">
                <div className="col-span-6">Item</div>
                <div className="col-span-2 text-center">Qty</div>
                <div className="col-span-4 text-right">Amount</div>
            </div>
            <Separator />
            {order.items.map(({ menuItem, quantity }) => (
              <div key={menuItem.id} className="grid grid-cols-12 text-sm">
                <div className="col-span-6">{menuItem.name}</div>
                <div className="col-span-2 text-center">{quantity}</div>
                <div className="col-span-4 text-right">₹{(menuItem.price * quantity).toFixed(2)}</div>
              </div>
            ))}
          </div>

          <Separator />

          <div className="my-4 space-y-2 text-sm">
            <div className="flex justify-between">
              <span>Subtotal</span>
              <span>₹{subtotal.toFixed(2)}</span>
            </div>
            <div className="flex justify-between">
              <span>Taxes (5%)</span>
              <span>₹{tax.toFixed(2)}</span>
            </div>
            <Separator />
            <div className="flex justify-between font-bold text-base">
              <span>TOTAL</span>
              <span>₹{total.toFixed(2)}</span>
            </div>
          </div>
          
           <div className="no-print mt-6 space-y-4">
            <Separator />
             <h3 className="font-semibold text-lg">Payment Method</h3>
              <RadioGroup value={paymentMethod} onValueChange={(value) => setPaymentMethod(value as 'cash' | 'bharatpe' | 'due')} className="flex space-x-4">
                <div className="flex items-center space-x-2">
                  <RadioGroupItem value="cash" id="cash" />
                  <Label htmlFor="cash">Cash</Label>
                </div>
                <div className="flex items-center space-x-2">
                  <RadioGroupItem value="bharatpe" id="bharatpe" />
                  <Label htmlFor="bharatpe">BharatPe (UPI)</Label>
                </div>
                 <div className="flex items-center space-x-2">
                  <RadioGroupItem value="due" id="due" />
                  <Label htmlFor="due">Due Amount</Label>
                </div>
              </RadioGroup>
              {error && (
                <Alert variant="destructive">
                  <AlertTriangle className="h-4 w-4" />
                  <AlertDescription>{error}</AlertDescription>
                </Alert>
              )}
           </div>


          <div className="text-center mt-6 text-xs text-muted-foreground printable-area">
            <p>Thank you for visiting!</p>
          </div>
        </div>

        <DialogFooter className="p-6 pt-0 no-print">
          <Button variant="outline" onClick={handleClose}>Close</Button>
          <Button onClick={handlePrint}>
            <Printer className="mr-2 h-4 w-4" /> Print Bill
          </Button>
          <Button variant="secondary" onClick={handleFinalizeAndClear}>Finalize & Settle</Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
