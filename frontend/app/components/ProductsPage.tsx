import { useState } from "react";

const categories = ["All", "Electronics", "Fashion", "Home", "Sports"];

const products = [
  { name: "Wireless Headphones", price: 79.99, category: "Electronics", color: "from-violet-500 to-purple-600", stock: "In stock" },
  { name: "Minimalist Watch", price: 129.0, category: "Fashion", color: "from-slate-600 to-slate-800", stock: "In stock" },
  { name: "Running Sneakers", price: 94.5, category: "Sports", color: "from-orange-400 to-red-500", stock: "Low stock" },
  { name: "Smart Home Hub", price: 149.99, category: "Electronics", color: "from-blue-500 to-cyan-500", stock: "In stock" },
  { name: "Linen Throw Pillow", price: 34.99, category: "Home", color: "from-amber-300 to-orange-400", stock: "In stock" },
  { name: "Canvas Tote Bag", price: 28.0, category: "Fashion", color: "from-rose-400 to-pink-500", stock: "In stock" },
  { name: "Yoga Mat Pro", price: 45.99, category: "Sports", color: "from-teal-400 to-emerald-600", stock: "In stock" },
  { name: "Desk Lamp LED", price: 59.99, category: "Home", color: "from-indigo-400 to-blue-600", stock: "Out of stock" },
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
        <h2 className="text-2xl font-bold text-gray-900">Products</h2>
        <p className="mt-1 text-sm text-gray-500">Browse our full catalog and add items to your cart</p>
      </section>

      <section className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <input
          type="search"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Search products..."
          className="w-full rounded-lg border border-gray-300 px-4 py-2.5 text-sm outline-none transition focus:border-green-500 focus:ring-2 focus:ring-green-100 sm:max-w-xs"
        />
        <p className="text-sm text-gray-500">
          {filtered.length} {filtered.length === 1 ? "product" : "products"}
        </p>
      </section>

      <section className="flex flex-wrap gap-2">
        {categories.map((category) => (
          <button
            key={category}
            type="button"
            onClick={() => setActiveCategory(category)}
            className={`rounded-full px-4 py-1.5 text-sm font-medium transition ${
              activeCategory === category
                ? "bg-green-600 text-white"
                : "border border-gray-200 bg-white text-gray-700 hover:bg-gray-50"
            }`}
          >
            {category}
          </button>
        ))}
      </section>

      {filtered.length === 0 ? (
        <div className="rounded-xl border border-gray-200 bg-white py-16 text-center shadow-sm">
          <p className="text-gray-500">No products match your search.</p>
        </div>
      ) : (
        <section className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {filtered.map((product) => (
            <article
              key={product.name}
              className="overflow-hidden rounded-xl border border-gray-200 bg-white shadow-sm transition hover:shadow-md"
            >
              <div className={`flex h-36 items-end justify-between bg-gradient-to-br p-3 ${product.color}`}>
                <span className="rounded-full bg-white/20 px-2.5 py-0.5 text-xs font-medium text-white backdrop-blur-sm">
                  {product.category}
                </span>
                <span
                  className={`rounded-full px-2.5 py-0.5 text-xs font-medium backdrop-blur-sm ${
                    product.stock === "Out of stock"
                      ? "bg-red-500/80 text-white"
                      : product.stock === "Low stock"
                        ? "bg-amber-500/80 text-white"
                        : "bg-white/20 text-white"
                  }`}
                >
                  {product.stock}
                </span>
              </div>
              <div className="p-4">
                <h3 className="font-semibold text-gray-900">{product.name}</h3>
                <div className="mt-3 flex items-center justify-between">
                  <span className="text-lg font-bold text-green-700">
                    ${product.price.toFixed(2)}
                  </span>
                  <button
                    type="button"
                    disabled={product.stock === "Out of stock"}
                    className="rounded-md bg-green-600 px-3 py-1.5 text-xs font-semibold text-white transition hover:bg-green-700 disabled:cursor-not-allowed disabled:bg-gray-300"
                  >
                    Add to cart
                  </button>
                </div>
              </div>
            </article>
          ))}
        </section>
      )}
    </div>
  );
}
