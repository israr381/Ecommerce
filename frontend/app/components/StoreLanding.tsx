type StoreLandingProps = {
  onLogin: () => void;
  onSignUp: () => void;
};

const categories = [
  { name: "Electronics", description: "Latest gadgets & tech", emoji: "📱" },
  { name: "Fashion", description: "Trendy styles for every season", emoji: "👗" },
  { name: "Home & Living", description: "Comfort for your space", emoji: "🏠" },
  { name: "Sports", description: "Gear up and stay active", emoji: "⚽" },
];

const featuredProducts = [
  { name: "Wireless Headphones", price: "$79.99", tag: "Best Seller", color: "from-violet-500 to-purple-600" },
  { name: "Minimalist Watch", price: "$129.00", tag: "New Arrival", color: "from-slate-600 to-slate-800" },
  { name: "Running Sneakers", price: "$94.50", tag: "Popular", color: "from-orange-400 to-red-500" },
  { name: "Smart Home Hub", price: "$149.99", tag: "Trending", color: "from-blue-500 to-cyan-500" },
];

const highlights = [
  { title: "Free Shipping", description: "On orders over $50", icon: "🚚" },
  { title: "Secure Checkout", description: "256-bit SSL encryption", icon: "🔒" },
  { title: "Easy Returns", description: "30-day hassle-free policy", icon: "↩️" },
  { title: "24/7 Support", description: "We're here whenever you need us", icon: "💬" },
];

export function StoreLanding({ onLogin, onSignUp }: StoreLandingProps) {
  return (
    <div className="space-y-20 pb-16">
      {/* Hero */}
      <section className="relative overflow-hidden rounded-2xl bg-gradient-to-br from-blue-600 via-blue-700 to-indigo-800 px-6 py-16 text-white shadow-xl sm:px-12 sm:py-20">
        <div className="absolute -right-16 -top-16 h-64 w-64 rounded-full bg-white/10 blur-3xl" />
        <div className="absolute -bottom-20 -left-10 h-56 w-56 rounded-full bg-indigo-400/20 blur-3xl" />

        <div className="relative mx-auto max-w-2xl text-center">
          <span className="inline-block rounded-full bg-white/15 px-4 py-1 text-sm font-medium backdrop-blur-sm">
            Welcome to our store
          </span>
          <h2 className="mt-6 text-4xl font-bold tracking-tight sm:text-5xl">
            Quality products, delivered to your door
          </h2>
          <p className="mt-4 text-lg text-blue-100">
            Browse thousands of curated items across electronics, fashion, home goods, and more.
            Create a free account to start shopping today.
          </p>
          <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <button
              type="button"
              onClick={onSignUp}
              className="w-full rounded-lg bg-white px-6 py-3 text-sm font-semibold text-blue-700 shadow-md transition hover:bg-blue-50 sm:w-auto"
            >
              Get Started — It&apos;s Free
            </button>
            <button
              type="button"
              onClick={onLogin}
              className="w-full rounded-lg border border-white/40 px-6 py-3 text-sm font-semibold text-white transition hover:bg-white/10 sm:w-auto"
            >
              Sign In
            </button>
          </div>
        </div>

        <div className="relative mx-auto mt-12 grid max-w-3xl grid-cols-3 gap-4 text-center">
          {[
            { value: "10k+", label: "Products" },
            { value: "50k+", label: "Happy Customers" },
            { value: "4.9★", label: "Average Rating" },
          ].map((stat) => (
            <div key={stat.label} className="rounded-xl bg-white/10 px-4 py-3 backdrop-blur-sm">
              <p className="text-2xl font-bold">{stat.value}</p>
              <p className="text-sm text-blue-200">{stat.label}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Categories */}
      <section>
        <div className="mb-8 text-center">
          <h3 className="text-2xl font-bold text-gray-900">Shop by Category</h3>
          <p className="mt-2 text-gray-600">Find exactly what you&apos;re looking for</p>
        </div>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {categories.map((cat) => (
            <div
              key={cat.name}
              className="group cursor-default rounded-xl border border-gray-200 bg-white p-6 shadow-sm transition hover:border-blue-200 hover:shadow-md"
            >
              <span className="text-3xl">{cat.emoji}</span>
              <h4 className="mt-3 font-semibold text-gray-900 group-hover:text-blue-700">
                {cat.name}
              </h4>
              <p className="mt-1 text-sm text-gray-500">{cat.description}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Featured Products */}
      <section>
        <div className="mb-8 flex items-end justify-between">
          <div>
            <h3 className="text-2xl font-bold text-gray-900">Featured Products</h3>
            <p className="mt-2 text-gray-600">Hand-picked favorites from our catalog</p>
          </div>
          <span className="hidden text-sm font-medium text-blue-600 sm:block">Sign in to shop →</span>
        </div>
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {featuredProducts.map((product) => (
            <article
              key={product.name}
              className="overflow-hidden rounded-xl border border-gray-200 bg-white shadow-sm transition hover:shadow-md"
            >
              <div className={`flex h-40 items-center justify-center bg-gradient-to-br ${product.color}`}>
                <span className="rounded-full bg-white/20 px-3 py-1 text-xs font-medium text-white backdrop-blur-sm">
                  {product.tag}
                </span>
              </div>
              <div className="p-4">
                <h4 className="font-semibold text-gray-900">{product.name}</h4>
                <p className="mt-1 text-lg font-bold text-blue-600">{product.price}</p>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* Highlights */}
      <section className="rounded-2xl border border-gray-200 bg-white p-8 shadow-sm">
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {highlights.map((item) => (
            <div key={item.title} className="flex items-start gap-3">
              <span className="text-2xl">{item.icon}</span>
              <div>
                <h4 className="font-semibold text-gray-900">{item.title}</h4>
                <p className="mt-0.5 text-sm text-gray-500">{item.description}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* CTA Banner */}
      <section className="rounded-2xl bg-gray-900 px-6 py-12 text-center text-white sm:px-12">
        <h3 className="text-2xl font-bold sm:text-3xl">Ready to start shopping?</h3>
        <p className="mx-auto mt-3 max-w-md text-gray-400">
          Join thousands of customers who trust us for quality products and fast delivery.
        </p>
        <div className="mt-6 flex flex-col items-center justify-center gap-3 sm:flex-row">
          <button
            type="button"
            onClick={onSignUp}
            className="w-full rounded-lg bg-blue-600 px-6 py-3 text-sm font-semibold transition hover:bg-blue-500 sm:w-auto"
          >
            Create Free Account
          </button>
          <button
            type="button"
            onClick={onLogin}
            className="w-full rounded-lg border border-gray-600 px-6 py-3 text-sm font-semibold text-gray-300 transition hover:border-gray-500 hover:text-white sm:w-auto"
          >
            Already have an account? Sign in
          </button>
        </div>
      </section>
    </div>
  );
}
