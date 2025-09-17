
'use client';

import { useState, useEffect } from 'react';

const foodItems = ['🍗', '🍖', '🥩', '🍔', '🍟', '🍕'];
const numberOfItems = 20;

export function FallingFood() {
  const [items, setItems] = useState<any[]>([]);

  useEffect(() => {
    const generatedItems = Array.from({ length: numberOfItems }).map((_, i) => {
      const style = {
        left: `${Math.random() * 100}vw`,
        animationDuration: `${Math.random() * 5 + 5}s`, // 5 to 10 seconds
        animationDelay: `${Math.random() * 5}s`,
        fontSize: `${Math.random() * 1.5 + 1}rem`, // 1rem to 2.5rem
      };
      const food = foodItems[Math.floor(Math.random() * foodItems.length)];
      return { id: i, style, food };
    });
    setItems(generatedItems);
  }, []);

  return (
    <div className="absolute top-0 left-0 w-full h-full pointer-events-none" aria-hidden="true">
      {items.map(item => (
        <div
          key={item.id}
          className="absolute animate-fall"
          style={item.style}
        >
          {item.food}
        </div>
      ))}
    </div>
  );
}
