
'use client';

import { useState } from 'react';
import { Minus, Plus, ShoppingCart, Trash2, X } from 'lucide-react';
import { useOrder } from '@/context/order-context';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Separator } from '@/components/ui/separator';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import BillModal from './bill-modal';
import Image from 'next/image';

export default function OrderSummary() {
  const {
    items,
    updateQuantity,
    removeItem,
    subtotal,
    tax,
    total,
    totalItems,
    orderType,
    setOrderType,
    tableNumber,
    setTableNumber,
    customerName,
    setCustomerName,
    customerPhone,
    setCustomerPhone,
    clearOrder,
    paymentMethod,
    setPaymentMethod
  } = useOrder();
  const [isBillModalOpen, setIsBillModalOpen] = useState(false);

  if (totalItems === 0) {
    return (
      <div className="flex flex-col items-center justify-center text-center h-96 border border-dashed rounded-lg">
        <ShoppingCart className="h-16 w-16 text-muted-foreground mb-4" />
        <h2 className="text-xl font-semibold">Your order is empty</h2>
        <p className="text-muted-foreground">Add items from the menu to get started.</p>
      </div>
    );
  }

  return (
    <div className="grid lg:grid-cols-3 gap-8">
      <Card className="lg:col-span-2">
        <CardHeader>
          <CardTitle>Order Items ({totalItems})</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {items.map(({ menuItem, quantity }) => (
              <div key={menuItem.id} className="flex items-center gap-4">
                <Image
                  src={menuItem.image}
                  alt={menuItem.name}
                  width={64}
                  height={64}
                  className="rounded-md object-cover"
                />
                <div className="flex-grow">
                  <p className="font-semibold">{menuItem.name}</p>
                  <p className="text-sm text-muted-foreground">₹{menuItem.price.toFixed(2)}</p>
                </div>
                <div className="flex items-center gap-2">
                  <Button variant="outline" size="icon" className="h-8 w-8" onClick={() => updateQuantity(menuItem.id, quantity - 1)}>
                    <Minus className="h-4 w-4" />
                  </Button>
                  <span className="w-8 text-center font-bold text-lg">{quantity}</span>
                   <Button variant="outline" size="icon" className="h-8 w-8" onClick={() => updateQuantity(menuItem.id, quantity + 1)}>
                    <Plus className="h-4 w-4" />
                  </Button>
                </div>
                <p className="w-24 text-right font-semibold">₹{(menuItem.price * quantity).toFixed(2)}</p>
                <Button variant="ghost" size="icon" className="h-8 w-8 text-muted-foreground hover:text-destructive" onClick={() => removeItem(menuItem.id)}>
                    <Trash2 className="h-4 w-4" />
                </Button>
              </div>
            ))}
          </div>
        </CardContent>
        <CardFooter>
            <Button variant="outline" onClick={clearOrder} className="text-destructive hover:text-destructive border-destructive/50">
                <X className="mr-2 h-4 w-4" /> Clear Order
            </Button>
        </CardFooter>
      </Card>

      <div className="lg:col-span-1 space-y-8">
        <Card>
          <CardHeader>
            <CardTitle>Order Details</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <RadioGroup value={orderType} onValueChange={(value) => setOrderType(value as 'dine-in' | 'takeaway')} className="flex space-x-4">
              <div className="flex items-center space-x-2">
                <RadioGroupItem value="dine-in" id="dine-in" />
                <Label htmlFor="dine-in">Dine-In</Label>
              </div>
              <div className="flex items-center space-x-2">
                <RadioGroupItem value="takeaway" id="takeaway" />
                <Label htmlFor="takeaway">Takeaway</Label>
              </div>
            </RadioGroup>
            <Separator />
            {orderType === 'dine-in' ? (
              <div>
                <Label htmlFor="table-number">Table Number</Label>
                <Input id="table-number" value={tableNumber} onChange={(e) => setTableNumber(e.target.value)} placeholder="e.g., 14" />
              </div>
            ) : (
                 <div className="space-y-2">
                <div>
                  <Label htmlFor="customer-name">Customer Name</Label>
                  <Input id="customer-name" value={customerName} onChange={(e) => setCustomerName(e.target.value)} placeholder="e.g., John Doe"/>
                </div>
                <div>
                  <Label htmlFor="customer-phone">Customer Phone</Label>
                  <Input id="customer-phone" value={customerPhone} onChange={(e) => setCustomerPhone(e.target.value)} placeholder="e.g., 9876543210"/>
                </div>
              </div>
            )}
             <Separator />
             <div>
                <Label>Payment Intention</Label>
                 <RadioGroup value={paymentMethod} onValueChange={(value) => setPaymentMethod(value as 'cash' | 'bharatpe' | 'due')} className="flex space-x-4 pt-2">
                    <div className="flex items-center space-x-2">
                        <RadioGroupItem value="cash" id="pay-cash" />
                        <Label htmlFor="pay-cash">Paying Now</Label>
                    </div>
                    <div className="flex items-center space-x-2">
                        <RadioGroupItem value="due" id="pay-due" />
                        <Label htmlFor="pay-due">Pay Later (Due)</Label>
                    </div>
                </RadioGroup>
            </div>

            {paymentMethod === 'due' && (
              <div className="space-y-2 pt-2 border-t">
                 <p className="text-sm text-muted-foreground">Enter customer details for the due payment.</p>
                <div>
                  <Label htmlFor="due-customer-name">Customer Name</Label>
                  <Input id="due-customer-name" value={customerName} onChange={(e) => setCustomerName(e.target.value)} placeholder="e.g., John Doe"/>
                </div>
                <div>
                  <Label htmlFor="due-customer-phone">Customer Phone</Label>
                  <Input id="due-customer-phone" value={customerPhone} onChange={(e) => setCustomerPhone(e.target.value)} placeholder="e.g., 9876543210"/>
                </div>
              </div>
            )}
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Summary</CardTitle>
          </CardHeader>
          <CardContent className="space-y-2">
            <div className="flex justify-between">
              <span className="text-muted-foreground">Subtotal</span>
              <span>₹{subtotal.toFixed(2)}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-muted-foreground">Taxes (5%)</span>
              <span>₹{tax.toFixed(2)}</span>
            </div>
            <Separator />
            <div className="flex justify-between font-bold text-lg">
              <span>Total</span>
              <span>₹{total.toFixed(2)}</span>
            </div>
          </CardContent>
          <CardFooter>
            <Button size="lg" className="w-full" onClick={() => setIsBillModalOpen(true)}>Generate Bill</Button>
          </CardFooter>
        </Card>
      </div>

      <BillModal isOpen={isBillModalOpen} onOpenChange={setIsBillModalOpen} />
    </div>
  );
}


