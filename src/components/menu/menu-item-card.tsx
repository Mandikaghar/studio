'use client';

import Image from 'next/image';
import { PlusCircle } from 'lucide-react';
import type { MenuItem } from '@/lib/data';
import { Button } from '@/components/ui/button';
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { useOrder } from '@/context/order-context';
import { useToast } from '@/hooks/use-toast';

type MenuItemCardProps = {
  item: MenuItem;
};

export default function MenuItemCard({ item }: MenuItemCardProps) {
  const { addItem } = useOrder();
  const { toast } = useToast();

  const handleAddToOrder = () => {
    addItem(item);
    toast({
      title: 'Added to order',
      description: `${item.name} has been added to your order.`,
    });
  };

  return (
    <Card className="flex flex-col overflow-hidden h-full transition-transform duration-200 hover:scale-105 hover:shadow-lg">
      <CardHeader className="p-0">
        <div className="relative aspect-video">
          <Image
            src={item.image}
            alt={item.name}
            fill
            className="object-cover"
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
            data-ai-hint={item.imageHint}
          />
        </div>
      </CardHeader>
      <CardContent className="p-4 flex-grow">
        <CardTitle className="text-lg font-headline mb-1">{item.name}</CardTitle>
        <CardDescription className="text-sm text-muted-foreground">
          {item.description}
        </CardDescription>
      </CardContent>
      <CardFooter className="p-4 flex items-center justify-between">
        <p className="text-lg font-semibold text-primary">₹{item.price.toFixed(2)}</p>
        <Button size="lg" onClick={handleAddToOrder}>
          <PlusCircle className="mr-2 h-5 w-5" />
          Add
        </Button>
      </CardFooter>
    </Card>
  );
}
