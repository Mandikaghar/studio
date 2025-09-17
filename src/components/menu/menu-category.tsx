import type { MenuCategory as MenuCategoryType } from '@/lib/data';
import MenuItemCard from './menu-item-card';

type MenuCategoryProps = {
  category: MenuCategoryType;
};

export default function MenuCategory({ category }: MenuCategoryProps) {
  return (
    <section>
      <h2 className="text-2xl font-semibold font-headline mb-6">{category.name}</h2>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
        {category.items.map((item) => (
          <MenuItemCard key={item.id} item={item} />
        ))}
      </div>
    </section>
  );
}
