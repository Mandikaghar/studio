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
import { Printer } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';
import { CookingPot } from 'lucide-react';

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
    clearOrder,
  } = useOrder();
  const { toast } = useToast();

  const handlePrint = () => {
    window.print();
  };
  
  const handleCloseAndClear = () => {
    onOpenChange(false);
    clearOrder();
    toast({
        title: "Order Cleared",
        description: "The current order has been cleared successfully.",
    });
  }

  return (
    <Dialog open={isOpen} onOpenChange={onOpenChange}>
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

          <Separator />

          <div className="text-center mt-6 text-xs text-muted-foreground">
            <p>Thank you for visiting!</p>
          </div>
        </div>

        <DialogFooter className="p-6 pt-0 no-print">
          <Button variant="outline" onClick={() => onOpenChange(false)}>Close</Button>
          <Button onClick={handlePrint}>
            <Printer className="mr-2 h-4 w-4" /> Print Bill
          </Button>
          <Button variant="secondary" onClick={handleCloseAndClear}>Finalize & Clear Order</Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
