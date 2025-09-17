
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
import { useOrder } from '@/context/order-context';
import { Separator } from '@/components/ui/separator';
import { Printer, CookingPot, AlertTriangle } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';
import { useState } from 'react';
import { Label } from '../ui/label';
import { RadioGroup, RadioGroupItem } from '../ui/radio-group';
import { Alert, AlertDescription } from '../ui/alert';

type BillModalProps = {
  isOpen: boolean;
  onOpenChange: (isOpen: boolean) => void;
};

export default function BillModal({ isOpen, onOpenChange }: BillModalProps) {
  const {
    items,
    subtotal,
    tax,
    total,
    orderType,
    tableNumber,
    customerName,
    customerPhone,
    clearOrder,
    paymentMethod,
    setPaymentMethod,
    addDuePayment,
    saveCompletedOrder
  } = useOrder();
  const { toast } = useToast();
  const [error, setError] = useState<string | null>(null);

  const handlePrint = () => {
    window.print();
  };
  
  const handleFinalizeAndClear = () => {
    setError(null);
    if (paymentMethod === 'due' && (!customerName || !customerPhone)) {
        setError('Customer Name and Phone are required for due payments.');
        return;
    }

    if (paymentMethod === 'due') {
        const duePayment = {
            id: `DUE-${Date.now()}`,
            customerName: customerName,
            customerPhone: customerPhone,
            amount: total,
            date: new Date(),
            status: 'unpaid' as const
        };
        addDuePayment(duePayment);
    }
    
    // Save the completed order to local storage
    saveCompletedOrder();

    toast({
        title: "Order Finalized",
        description: `Payment marked as ${paymentMethod}. The order has been cleared.`,
    });
    
    // Reset state and close modal
    onOpenChange(false);
    clearOrder();
    setPaymentMethod('cash');
    setError(null);
  }

  const handleClose = () => {
    onOpenChange(false);
    setError(null);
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
            {orderType === 'dine-in' ? (
              <p><strong>Table:</strong> {tableNumber || 'N/A'}</p>
            ) : (
              <p><strong>Customer:</strong> {customerName || 'N/A'}</p>
            )}
             {customerPhone && <p><strong>Phone:</strong> {customerPhone}</p>}
          </div>

          <Separator />

          <div className="my-4 space-y-2">
            <div className="grid grid-cols-12 font-bold">
                <div className="col-span-6">Item</div>
                <div className="col-span-2 text-center">Qty</div>
                <div className="col-span-4 text-right">Amount</div>
            </div>
            <Separator />
            {items.map(({ menuItem, quantity }) => (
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
          <Button variant="secondary" onClick={handleFinalizeAndClear}>Finalize & Clear Order</Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
