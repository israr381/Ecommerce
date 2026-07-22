import { Button } from "./Button";

type StoreLandingProps = {
  onLogin: () => void;
  onSignUp: () => void;
};

const categories = [
  { name: "Electronics", description: "Latest gadgets & tech", emoji: "📱", color: "from-blue-500/10 to-indigo-500/10" },
  { name: "Fashion", description: "Trendy styles for every season", emoji: "👗", color: "from-pink-500/10 to-rose-500/10" },
  { name: "Home & Living", description: "Comfort for your space", emoji: "🏠", color: "from-amber-500/10 to-orange-500/10" },
  { name: "Sports", description: "Gear up and stay active", emoji: "⚽", color: "from-emerald-500/10 to-teal-500/10" },
];

const featuredProducts = [
  { name: "Wireless Headphones", price: "$79.99", tag: "Best Seller", color: "from-violet-500 to-purple-600", imageEmoji: "🎧" },
  { name: "Minimalist Watch", price: "$129.00", tag: "New Arrival", color: "from-slate-700 to-slate-900", imageEmoji: "⌚" },
  { name: "Running Sneakers", price: "$94.50", tag: "Popular", color: "from-rose-500 to-orange-600", imageEmoji: "👟" },
  { name: "Smart Home Hub", price: "$149.99", tag: "Trending", color: "from-blue-600 to-cyan-500", imageEmoji: "🎛️" },
];

const highlights = [
  { title: "Free Shipping", description: "On orders over $50", icon: "🚚" },
  { title: "Secure Checkout", description: "256-bit SSL encryption", icon: "🔒" },
  { title: "Easy Returns", description: "30-day hassle-free policy", icon: "↩️" },
  { title: "24/7 Support", description: "We're here whenever you need us", icon: "💬" },
];

export function StoreLanding({ onLogin, onSignUp }: StoreLandingProps) {
  return (
    <div className="space-y-24 px-4 sm:px-6 lg:px-8 py-12 min-h-screen">
      {/* Hero Section */}
      <section className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-slate-900 via-indigo-950 to-slate-900 p-8 shadow-2xl sm:p-12 lg:p-16">
        {/* Decorative background glows */}
        <div className="absolute -right-20 -top-20 h-96 w-96 rounded-full bg-indigo-500/20 blur-3xl pointer-events-none" />
        <div className="absolute -bottom-20 -left-20 h-96 w-96 rounded-full bg-blue-500/20 blur-3xl pointer-events-none" />

        <div className="grid items-center gap-12 lg:grid-cols-12 relative z-10">
          {/* Hero Content */}
          <div className="lg:col-span-7 space-y-6 text-left">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-indigo-500/10 px-4 py-1.5 text-xs font-semibold text-indigo-300 border border-indigo-500/20">
              ✨ Welcome to the Future of Shopping
            </span>
            <h2 className="text-4xl font-extrabold tracking-tight text-white sm:text-5xl lg:text-6xl">
              Quality products, <br />
              <span className="bg-gradient-to-r from-blue-400 via-indigo-300 to-purple-400 bg-clip-text text-transparent">
                delivered to your door
              </span>
            </h2>
            <p className="max-w-xl text-base sm:text-lg text-slate-300 font-light leading-relaxed">
              Browse thousands of curated items across electronics, fashion, home goods, and more. Create a free account to start shopping today.
            </p>

            {/* Buttons */}
            <div className="flex flex-col sm:flex-row gap-4 pt-2">
              <Button
                variant="white"
                onClick={onSignUp}
                className="w-full sm:w-auto bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-500 hover:to-indigo-500 text-white font-semibold py-3 px-8 rounded-xl shadow-lg shadow-indigo-500/20 transition-all hover:scale-105 active:scale-95 border-0 cursor-pointer"
              >
                Get Started — It&apos;s Free
              </Button>
              <Button
                variant="secondary"
                onClick={onLogin}
                className="w-full sm:w-auto border border-slate-700 bg-slate-800/40 text-slate-200 hover:bg-slate-800/80 font-semibold py-3 px-8 rounded-xl transition-all hover:scale-105 active:scale-95 backdrop-blur-sm"
              >
                Sign In to Account
              </Button>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-3 gap-4 pt-8 border-t border-slate-800/60 max-w-lg">
              {[
                { value: "10k+", label: "Products" },
                { value: "50k+", label: "Customers" },
                { value: "4.9★", label: "Rating" },
              ].map((stat) => (
                <div key={stat.label} className="space-y-1">
                  <p className="text-2xl font-extrabold text-white">{stat.value}</p>
                  <p className="text-xs text-slate-400 font-medium tracking-wider uppercase">{stat.label}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Hero Image */}
          <div className="lg:col-span-5 flex justify-center relative">
            <div className="relative group w-full max-w-[420px] aspect-square lg:max-w-none">
              {/* Neon background light effect */}
              <div className="absolute -inset-0.5 rounded-3xl bg-gradient-to-r from-blue-500 to-purple-600 opacity-30 blur-2xl transition duration-1000 group-hover:opacity-40" />

              <div className="relative overflow-hidden rounded-3xl border border-white/10 bg-slate-900/60 shadow-2xl p-2 backdrop-blur-md">
                <img
                  src="/ecommerce_hero.png"
                  alt="Premium Gadgets Showcase"
                  className="w-full h-auto object-cover rounded-2xl transform transition-transform duration-700 group-hover:scale-105"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Categories */}
      <section className="space-y-10">
        <div className="text-center max-w-xl mx-auto space-y-3">
          <h3 className="text-3xl font-bold tracking-tight text-gray-900 dark:text-slate-100 sm:text-4xl">
            Shop by Category
          </h3>
          <p className="text-gray-500 dark:text-slate-400">
            Explore our diverse ranges, selected for absolute quality and style
          </p>
        </div>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {categories.map((cat) => (
            <div
              key={cat.name}
              className="group cursor-pointer relative overflow-hidden rounded-2xl border border-gray-100 dark:border-slate-800 bg-white dark:bg-slate-800 p-6 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-indigo-100 dark:hover:border-indigo-900/50 hover:shadow-xl hover:shadow-indigo-500/5"
            >
              <div className={`inline-flex items-center justify-center w-14 h-14 rounded-xl bg-gradient-to-br ${cat.color} mb-4 transform transition-transform duration-300 group-hover:scale-110`}>
                <span className="text-3xl">{cat.emoji}</span>
              </div>
              <h4 className="font-bold text-lg text-gray-900 dark:text-slate-100 group-hover:text-indigo-600 dark:group-hover:text-indigo-400 transition-colors">
                {cat.name}
              </h4>
              <p className="mt-1.5 text-sm text-gray-500 dark:text-slate-400 leading-relaxed">{cat.description}</p>

              {/* Subtle bottom accent line */}
              <div className="absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r from-blue-500 to-indigo-600 transform scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-left" />
            </div>
          ))}
        </div>
      </section>

      {/* Featured Products */}
      <section className="space-y-10">
        <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4">
          <div className="space-y-2">
            <h3 className="text-3xl font-bold tracking-tight text-gray-900 dark:text-slate-100">
              Featured Products
            </h3>
            <p className="text-gray-500 dark:text-slate-400">
              Hand-picked catalog items crafted for excellence
            </p>
          </div>
          <button
            onClick={onLogin}
            className="inline-flex items-center gap-1 text-sm font-semibold text-indigo-600 dark:text-indigo-400 hover:text-indigo-500 group border-0 bg-transparent cursor-pointer"
          >
            Sign in to start shopping
            <span className="transform transition-transform group-hover:translate-x-1">→</span>
          </button>
        </div>

        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {featuredProducts.map((product) => (
            <article
              key={product.name}
              className="group overflow-hidden rounded-2xl border border-gray-100 dark:border-slate-800 bg-white dark:bg-slate-800 shadow-sm transition-all duration-300 hover:-translate-y-1.5 hover:shadow-xl"
            >
              <div className={`relative flex h-52 items-center justify-center bg-gradient-to-br ${product.color} p-6 overflow-hidden`}>
                <div className="absolute inset-0 bg-black/5 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                <span className="absolute top-4 left-4 z-10 rounded-full bg-white/20 px-3 py-1 text-xs font-semibold text-white backdrop-blur-md">
                  {product.tag}
                </span>

                {/* Product 3D emoji illustration */}
                <span className="text-7xl transform transition-transform duration-500 group-hover:scale-125 group-hover:rotate-6 select-none drop-shadow-lg">
                  {product.imageEmoji}
                </span>
              </div>
              <div className="p-5 space-y-2">
                <h4 className="font-bold text-gray-900 dark:text-slate-100 group-hover:text-indigo-600 dark:group-hover:text-indigo-400 transition-colors">
                  {product.name}
                </h4>
                <div className="flex items-center justify-between pt-1">
                  <p className="text-xl font-extrabold text-indigo-600 dark:text-indigo-400">{product.price}</p>
                  <span className="text-xs font-medium text-gray-400 dark:text-slate-400 bg-gray-50 dark:bg-slate-700/60 px-2.5 py-1 rounded-md">
                    In Stock
                  </span>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* Highlights */}
      <section className="rounded-3xl border border-gray-100 dark:border-slate-800 bg-white dark:bg-slate-800 p-8 lg:p-10 shadow-sm">
        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {highlights.map((item) => (
            <div key={item.title} className="flex gap-4 items-start">
              <span className="flex items-center justify-center w-12 h-12 rounded-xl bg-gray-50 dark:bg-slate-700/60 text-2xl shadow-inner shrink-0">
                {item.icon}
              </span>
              <div className="space-y-1">
                <h4 className="font-bold text-gray-900 dark:text-slate-100">{item.title}</h4>
                <p className="text-sm text-gray-500 dark:text-slate-400 leading-relaxed">{item.description}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* CTA Banner */}
      <section className="relative overflow-hidden rounded-3xl bg-gradient-to-r from-indigo-950 via-slate-900 to-purple-950 px-8 py-16 text-center text-white shadow-2xl sm:px-16 sm:py-20">
        <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] rounded-full bg-purple-500/10 blur-3xl pointer-events-none" />

        <div className="relative z-10 max-w-xl mx-auto space-y-6">
          <h3 className="text-3xl font-extrabold sm:text-4xl tracking-tight leading-tight">
            Ready to start shopping?
          </h3>
          <p className="text-slate-300 font-light leading-relaxed">
            Join thousands of customers who trust us for top-tier products, secure checkout, and incredibly fast delivery.
          </p>
          <div className="pt-4 flex flex-col sm:flex-row items-center justify-center gap-4">
            <Button
              variant="white"
              onClick={onSignUp}
              className="w-full sm:w-auto bg-white text-indigo-950 hover:bg-slate-100 font-semibold py-3 px-8 rounded-xl transition-transform hover:scale-105 active:scale-95 shadow-xl shadow-black/10 border-0 cursor-pointer"
            >
              Create Free Account
            </Button>
            <Button
              variant="secondary"
              onClick={onLogin}
              className="w-full sm:w-auto border border-white/20 bg-white/5 hover:bg-white/10 text-white font-semibold py-3 px-8 rounded-xl transition-transform hover:scale-105 active:scale-95"
            >
              Already a member? Sign in
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
}
