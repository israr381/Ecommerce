import { Button } from "./Button";

type StoreHomeProps = {
  username: string;
};

const quickLinks = [
  { label: "Browse All", emoji: "🛍️" },
  { label: "My Orders", emoji: "📦" },
  { label: "Wishlist", emoji: "❤️" },
  { label: "Deals", emoji: "🏷️" },
];

const picks = [
  { name: "Wireless Headphones", price: "$79.99", tag: "Best Seller", color: "from-violet-500 to-purple-600", imageEmoji: "🎧" },
  { name: "Minimalist Watch", price: "$129.00", tag: "New Arrival", color: "from-slate-700 to-slate-900", imageEmoji: "⌚" },
  { name: "Running Sneakers", price: "$94.50", tag: "Popular", color: "from-rose-500 to-orange-600", imageEmoji: "👟" },
  { name: "Smart Home Hub", price: "$149.99", tag: "Trending", color: "from-blue-600 to-cyan-500", imageEmoji: "🎛️" },
];

export function StoreHome({ username }: StoreHomeProps) {
  return (
    <div className="space-y-12 pb-16">
      {/* Hero Banner Section */}
      <section className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-green-600 via-emerald-700 to-teal-800 p-8 shadow-2xl sm:p-10 lg:p-12 text-white">
        {/* Decorative background glows */}
        <div className="absolute -right-20 -top-20 h-96 w-96 rounded-full bg-emerald-500/20 blur-3xl pointer-events-none" />
        <div className="absolute -bottom-20 -left-20 h-96 w-96 rounded-full bg-teal-500/20 blur-3xl pointer-events-none" />

        <div className="grid items-center gap-8 lg:grid-cols-12 relative z-10">
          {/* Hero Content */}
          <div className="lg:col-span-7 space-y-6 text-left">
            <div>
              <p className="text-sm font-semibold tracking-wider text-emerald-100 uppercase">Good to see you again</p>
              <h2 className="mt-1 text-3xl font-extrabold sm:text-4xl lg:text-5xl leading-tight">
                Welcome back, <span className="bg-gradient-to-r from-white via-emerald-100 to-teal-200 bg-clip-text text-transparent">{username}</span>!
              </h2>
            </div>
            <p className="max-w-lg text-base text-emerald-50 leading-relaxed font-light">
              Your personalized store is ready. Explore new arrivals and pick up where you left off.
            </p>
            <div className="grid grid-cols-2 gap-3 sm:grid-cols-4 pt-2">
              {quickLinks.map((link) => (
                <Button
                  key={link.label}
                  variant="ghost"
                  className="text-left border border-white/10 bg-white/5 hover:bg-white/10 text-white font-medium py-2.5 px-4 rounded-xl transition-all hover:scale-105 active:scale-95 backdrop-blur-sm cursor-pointer"
                >
                  <span className="mr-2 text-lg">{link.emoji}</span>
                  {link.label}
                </Button>
              ))}
            </div>
          </div>

          {/* Hero Image Showcase */}
          <div className="lg:col-span-5 flex justify-center relative">
            <div className="relative group w-full max-w-[320px] aspect-square lg:max-w-none">
              {/* Neon background light effect in emerald/teal */}
              <div className="absolute -inset-0.5 rounded-3xl bg-gradient-to-r from-emerald-400 to-teal-500 opacity-40 blur-2xl transition duration-1000 group-hover:opacity-50" />

              <div className="relative overflow-hidden rounded-3xl border border-white/15 bg-slate-900/40 shadow-2xl p-2 backdrop-blur-md">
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

      {/* Recommended for you Section */}
      <section className="space-y-6">
        <div className="space-y-1">
          <h3 className="text-2xl font-bold tracking-tight text-gray-900 dark:text-slate-100">Recommended for you</h3>
          <p className="text-sm text-gray-500 dark:text-slate-400">Based on popular picks this week</p>
        </div>
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {picks.map((product) => (
            <article
              key={product.name}
              className="group overflow-hidden rounded-2xl border border-gray-100 dark:border-slate-800 bg-white dark:bg-slate-800 shadow-sm transition-all duration-300 hover:-translate-y-1.5 hover:shadow-xl"
            >
              <div className={`relative flex h-48 items-center justify-center bg-gradient-to-br ${product.color} p-6 overflow-hidden`}>
                <div className="absolute inset-0 bg-black/5 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                
                {product.tag && (
                  <span className="absolute top-4 left-4 z-10 rounded-full bg-white/20 px-3 py-1 text-xs font-semibold text-white backdrop-blur-md">
                    {product.tag}
                  </span>
                )}

                {/* Product 3D emoji illustration */}
                <span className="text-6xl transform transition-transform duration-500 group-hover:scale-125 group-hover:rotate-6 select-none drop-shadow-lg">
                  {product.imageEmoji}
                </span>
              </div>
              <div className="p-5 space-y-3">
                <h4 className="font-bold text-gray-900 dark:text-slate-100 group-hover:text-emerald-600 dark:group-hover:text-emerald-400 transition-colors">
                  {product.name}
                </h4>
                <div className="flex items-center justify-between pt-1">
                  <span className="text-lg font-extrabold text-emerald-600 dark:text-emerald-400">{product.price}</span>
                  <Button variant="green">
                    Add to cart
                  </Button>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* Info Cards Section */}
      <section className="grid gap-4 sm:grid-cols-3">
        {[
          { title: "Free delivery", desc: "Eligible on your next order over $50" },
          { title: "Member perks", desc: "Early access to sales & new drops" },
          { title: "Track orders", desc: "Real-time updates on every purchase" },
        ].map((item) => (
          <div key={item.title} className="rounded-xl border border-gray-200 dark:border-slate-800 bg-white dark:bg-slate-800 p-5 shadow-sm">
            <h4 className="font-semibold text-gray-900 dark:text-slate-100">{item.title}</h4>
            <p className="mt-1 text-sm text-gray-500 dark:text-slate-400">{item.desc}</p>
          </div>
        ))}
      </section>
    </div>
  );
}
