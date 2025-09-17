import { PlaceHolderImages } from './placeholder-images';

export type MenuItem = {
  id: string;
  name: string;
  description: string;
  price: number;
  image: string;
  imageHint: string;
  category: string;
};

export type MenuCategory = {
  name: string;
  items: MenuItem[];
};

const findImage = (id: string) => {
    const img = PlaceHolderImages.find(p => p.id === id);
    return {
        url: img?.imageUrl || `https://picsum.photos/seed/${id}/600/400`,
        hint: img?.imageHint || id,
    };
};

export const menuData: MenuCategory[] = [
  {
    name: 'Starters',
    items: [
      {
        id: 'hummus-platter',
        name: 'Hummus Platter',
        description: 'Creamy hummus served with warm pita bread and olive oil.',
        price: 250,
        image: findImage('hummus').url,
        imageHint: findImage('hummus').hint,
        category: 'Starters',
      },
      {
        id: 'falafel-plate',
        name: 'Falafel Plate',
        description: 'Crispy fried falafel balls served with tahini sauce.',
        price: 200,
        image: findImage('falafel').url,
        imageHint: findImage('falafel').hint,
        category: 'Starters',
      },
      {
        id: 'chicken-wings',
        name: 'Chicken Wings',
        description: 'Juicy chicken wings tossed in a spicy sauce.',
        price: 280,
        image: findImage('chicken-wings').url,
        imageHint: findImage('chicken-wings').hint,
        category: 'Starters',
      },
      {
        id: 'mutton-soup',
        name: 'Mutton Soup',
        description: 'A hearty soup made with tender mutton and spices.',
        price: 180,
        image: findImage('mutton-soup').url,
        imageHint: findImage('mutton-soup').hint,
        category: 'Starters',
      },
    ],
  },
  {
    name: 'Main Course',
    items: [
      {
        id: 'chicken-mandi',
        name: 'Chicken Mandi',
        description: 'Aromatic rice with slow-cooked chicken, served with a special sauce.',
        price: 450,
        image: findImage('mandi').url,
        imageHint: findImage('mandi').hint,
        category: 'Main Course',
      },
      {
        id: 'mutton-biryani',
        name: 'Mutton Biryani',
        description: 'Flavorful basmati rice cooked with tender mutton pieces and spices.',
        price: 550,
        image: findImage('biryani').url,
        imageHint: findImage('biryani').hint,
        category: 'Main Course',
      },
      {
        id: 'lamb-kabsa',
        name: 'Lamb Kabsa',
        description: 'Spiced rice and lamb, a traditional Arabian delicacy.',
        price: 600,
        image: findImage('kabsa').url,
        imageHint: findImage('kabsa').hint,
        category: 'Main Course',
      },
      {
        id: 'fish-mandi',
        name: 'Fish Mandi',
        description: 'Aromatic rice with grilled fish, a coastal delight.',
        price: 500,
        image: findImage('fish-mandi').url,
        imageHint: findImage('fish-mandi').hint,
        category: 'Main Course',
      },
    ],
  },
  {
    name: 'Grills & Wraps',
    items: [
       {
        id: 'grilled-chicken',
        name: 'Full Grilled Chicken',
        description: 'Whole chicken marinated and grilled to perfection.',
        price: 700,
        image: findImage('grill-chicken').url,
        imageHint: findImage('grill-chicken').hint,
        category: 'Grills & Wraps',
      },
      {
        id: 'chicken-shawarma',
        name: 'Chicken Shawarma Wrap',
        description: 'Juicy chicken strips wrapped in pita bread with garlic sauce.',
        price: 180,
        image: findImage('shawarma').url,
        imageHint: findImage('shawarma').hint,
        category: 'Grills & Wraps',
      },
      {
        id: 'paneer-shawarma',
        name: 'Paneer Shawarma',
        description: 'A vegetarian delight with grilled paneer and veggies.',
        price: 160,
        image: findImage('paneer-shawarma').url,
        imageHint: findImage('paneer-shawarma').hint,
        category: 'Grills & Wraps',
      },
    ],
  },
  {
    name: 'Desserts',
    items: [
      {
        id: 'kunafa-dessert',
        name: 'Kunafa',
        description: 'A sweet cheese pastry soaked in sugar syrup.',
        price: 300,
        image: findImage('kunafa').url,
        imageHint: findImage('kunafa').hint,
        category: 'Desserts',
      },
      {
        id: 'gulab-jamun',
        name: 'Gulab Jamun',
        description: 'Soft berry-sized balls made of milk solids, deep-fried and soaked in sugar syrup.',
        price: 120,
        image: findImage('gulab-jamun').url,
        imageHint: findImage('gulab-jamun').hint,
        category: 'Desserts',
      },
    ],
  },
];
