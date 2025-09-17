import { menuData } from '@/lib/data';
import MenuCategory from '@/components/menu/menu-category';
import { ScrollArea } from '@/components/ui/scroll-area';

export default function MenuPage() {
  return (
    <ScrollArea className="h-[calc(100vh-theme(spacing.4))]">
      <div className="p-4 md:p-8">
        <header className="mb-8">
          <h1 className="text-3xl font-bold font-headline">Our Menu</h1>
          <p className="text-muted-foreground">
            Explore our authentic Arabian dishes.
          </p>
        </header>
        <div className="space-y-12">
          {menuData.map((category) => (
            <MenuCategory key={category.name} category={category} />
          ))}
        </div>
      </div>
    </ScrollArea>
  );
}
