import { CookingPot } from 'lucide-react';

export function Logo() {
  return (
    <div className="flex items-center gap-2">
      <CookingPot className="h-8 w-8 text-primary" />
      <h1 className="text-xl font-headline font-semibold">
        Waah! Mandi Ka Ghar
      </h1>
    </div>
  );
}
