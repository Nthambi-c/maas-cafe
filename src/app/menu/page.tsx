
"use client";

import { useState } from "react";

const menuItems = [
  {
    id: 1,
    name: "Classic Beef Burger",
    description: "Juicy beef patty served with fresh ingredients.",
    price: 850,
    image: "/images/beef-burger.jpg",
  },
  {
    id: 2,
    name: "Creamy Chicken Pasta",
    description: "Creamy pasta with tender chicken.",
    price: 950,
    image: "/images/chicken-pasta.jpg",
  },
  {
    id: 3,
    name: "Grilled Chicken Bowl",
    description: "Grilled chicken served with a delicious bowl of sides.",
    price: 750,
    image: "/images/chicken-bowl.jpg",
  },
  {
    id: 4,
    name: "Iced Caramel Latte",
    description: "A refreshing iced coffee with caramel.",
    price: 450,
    image: "/images/iced-latte.jpg",
  },
];

export default function MenuPage() {
  const [cart, setCart] = useState<Record<number, number>>({});

  function addToCart(itemId: number) {
    setCart((previousCart) => ({
      ...previousCart,
      [itemId]: (previousCart[itemId] || 0) + 1,
    }));
  }

  const cartCount = Object.values(cart).reduce(
    (total, quantity) => total + quantity,
    0
  );

  const cartTotal = menuItems.reduce(
    (total, item) => total + item.price * (cart[item.id] || 0),
    0
  );

  return (
    <main className="min-h-screen bg-[#F5EFE5] px-6 py-16 text-[#38251E] md:px-12">

      <div className="mb-12 text-center">
        <p className="mb-3 text-sm uppercase tracking-[0.3em]">
          Freshly prepared for you
        </p>
        <h1 className="font-serif text-5xl font-bold">
          Our Menu
        </h1>
        <p className="mt-4">
          Explore our selection of food and drinks.
        </p>
      </div>

      <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
        {menuItems.map((item) => (
          <div
            key={item.id}
            className="overflow-hidden rounded-2xl bg-white shadow-sm"
          >
            <img
              src={item.image}
              alt={item.name}
              className="h-56 w-full object-cover"
            />

            <div className="p-5">
              <h2 className="text-xl font-semibold">
                {item.name}
              </h2>

              <p className="mt-2 text-sm text-gray-600">
                {item.description}
              </p>

              <div className="mt-5 flex items-center justify-between">
                <p className="font-semibold">
                  KSh {item.price}
                </p>

                <button
                  onClick={() => addToCart(item.id)}
                  className="rounded-full bg-[#38251E] px-4 py-2 text-sm text-white hover:bg-[#674638]"
                >
                  Add to Cart
                </button>
              </div>

              {cart[item.id] > 0 && (
                <p className="mt-3 text-sm font-medium text-[#777B58]">
                  In cart: {cart[item.id]}
                </p>
              )}
            </div>
          </div>
        ))}
      </div>

      <div className="mt-16 rounded-2xl bg-[#38251E] p-8 text-white">
        <h2 className="text-2xl font-semibold">
          Your Cart
        </h2>

        <p className="mt-3">
          Items: {cartCount}
        </p>

        <p className="mt-2 text-xl font-semibold">
          Total: KSh {cartTotal.toLocaleString("en-KE")}
        </p>
      </div>

    </main>
  );
}
