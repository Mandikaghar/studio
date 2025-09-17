import { CookingPot } from 'lucide-react';

export function Logo() {
  return (
    <div className="flex items-center gap-2">
      <CookingPot className="h-8 w-8 text-primary" />
      <div>
        <h1 className="text-xl font-headline font-semibold leading-tight">
            Waah! Mandi Ka Ghar
        </h1>
        <p className="text-sm text-muted-foreground">
            Arabian Restaurant
        </p>
      </div>
    </div>
  );
}
