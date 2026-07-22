import { Button } from "./Button";
import { useState } from "react";

const categories = ["All", "Electronics", "Fashion", "Home", "Sports"];

const products = [
  { name: "Wireless Headphones", price: 79.99, category: "Electronics", color: "from-violet-500 to-purple-600", stock: "In stock", imageEmoji: "🎧" },
  { name: "Minimalist Watch", price: 129.0, category: "Fashion", color: "from-slate-700 to-slate-900", stock: "In stock", imageEmoji: "⌚" },
  { name: "Running Sneakers", price: 94.5, category: "Sports", color: "from-rose-500 to-orange-600", stock: "Low stock", imageEmoji: "👟" },
  { name: "Smart Home Hub", price: 149.99, category: "Electronics", color: "from-blue-600 to-cyan-500", stock: "In stock", imageEmoji: "🎛️" },
  { name: "Linen Throw Pillow", price: 34.99, category: "Home", color: "from-amber-300 to-orange-400", stock: "In stock", imageEmoji: "🛋️" },
  { name: "Canvas Tote Bag", price: 28.0, category: "Fashion", color: "from-rose-400 to-pink-500", stock: "In stock", imageEmoji: "👜" },
  { name: "Yoga Mat Pro", price: 45.99, category: "Sports", color: "from-teal-400 to-emerald-600", stock: "In stock", imageEmoji: "🧘" },
  { name: "Desk Lamp LED", price: 59.99, category: "Home", color: "from-indigo-400 to-blue-600", stock: "Out of stock", imageEmoji: "💡" },
];

export function ProductsPage() {
  const [activeCategory, setActiveCategory] = useState("All");
  const [search, setSearch] = useState("");

  const filtered = products.filter((product) => {
    const matchesCategory = activeCategory === "All" || product.category === activeCategory;
    const matchesSearch =
      search.trim() === "" ||
      product.name.toLowerCase().includes(search.trim().toLowerCase());
    return matchesCategory && matchesSearch;
  });

  return (
    <div className="space-y-8 pb-16">
      <section>
        <h2 className="text-2xl font-bold text-gray-900 dark:text-slate-100">Products</h2>
        <p className="mt-1 text-sm text-gray-500 dark:text-slate-400">Browse our full catalog and add items to your cart</p>
      </section>

      <section className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <input
          type="search"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Search products..."
          className="w-full rounded-lg border border-gray-300 dark:border-slate-700 bg-white dark:bg-slate-800 px-4 py-2.5 text-sm text-gray-900 dark:text-slate-100 outline-none transition focus:border-green-500 focus:ring-2 focus:ring-green-100 dark:focus:ring-emerald-900/40 sm:max-w-xs"
        />
        <p className="text-sm text-gray-500 dark:text-slate-400">
          {filtered.length} {filtered.length === 1 ? "product" : "products"}
        </p>
      </section>

      <section className="flex flex-wrap gap-2">
        {categories.map((category) => (
          <Button
            key={category}
            variant="category"
            onClick={() => setActiveCategory(category)}
            isActive={activeCategory === category}
          >
            {category}
          </Button>
        ))}
      </section>

      {filtered.length === 0 ? (
        <div className="rounded-xl border border-gray-200 dark:border-slate-800 bg-white dark:bg-slate-800 py-16 text-center shadow-sm">
          <p className="text-gray-500 dark:text-slate-400">No products match your search.</p>
        </div>
      ) : (
        <section className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {filtered.map((product) => (
            <article
              key={product.name}
              className="group overflow-hidden rounded-2xl border border-gray-150 dark:border-slate-800 bg-white dark:bg-slate-800 shadow-sm transition-all duration-300 hover:-translate-y-1.5 hover:shadow-xl"
            >
              <div className={`relative flex h-48 items-center justify-center bg-gradient-to-br p-6 overflow-hidden ${product.color}`}>
                <div className="absolute inset-0 bg-black/5 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

                <span className="absolute top-4 left-4 z-10 rounded-full bg-white/20 px-2.5 py-0.5 text-xs font-semibold text-white backdrop-blur-md">
                  {product.category}
                </span>

                <span
                  className={`absolute top-4 right-4 z-10 rounded-full px-2.5 py-0.5 text-xs font-semibold backdrop-blur-md ${
                    product.stock === "Out of stock"
                      ? "bg-red-500/80 text-white"
                      : product.stock === "Low stock"
                      ? "bg-amber-500/80 text-white"
                      : "bg-white/20 text-white"
                  }`}
                >
                  {product.stock}
                </span>

                {/* Product 3D emoji illustration */}
                <span className="text-6xl transform transition-transform duration-500 group-hover:scale-125 group-hover:rotate-6 select-none drop-shadow-lg">
                  {product.imageEmoji}
                </span>
              </div>
              <div className="p-5 space-y-3">
                <h3 className="font-bold text-gray-900 dark:text-slate-100 group-hover:text-emerald-600 dark:group-hover:text-emerald-400 transition-colors">
                  {product.name}
                </h3>
                <div className="flex items-center justify-between pt-1">
                  <span className="text-lg font-extrabold text-emerald-600 dark:text-emerald-400">
                    ${product.price.toFixed(2)}
                  </span>
                  <Button
                    variant="green"
                    disabled={product.stock === "Out of stock"}
                  >
                    Add to cart
                  </Button>
                </div>
              </div>
            </article>
          ))}
        </section>
      )}
    </div>
  );
}
