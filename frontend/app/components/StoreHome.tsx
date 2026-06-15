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
  { name: "Wireless Headphones", price: "$79.99", color: "from-violet-500 to-purple-600" },
  { name: "Minimalist Watch", price: "$129.00", color: "from-slate-600 to-slate-800" },
  { name: "Running Sneakers", price: "$94.50", color: "from-orange-400 to-red-500" },
  { name: "Smart Home Hub", price: "$149.99", color: "from-blue-500 to-cyan-500" },
];

export function StoreHome({ username }: StoreHomeProps) {
  return (
    <div className="space-y-12 pb-16">
      <section className="rounded-2xl bg-gradient-to-br from-green-600 to-emerald-700 px-6 py-10 text-white shadow-lg sm:px-10">
        <p className="text-sm font-medium text-green-100">Good to see you again</p>
        <h2 className="mt-1 text-3xl font-bold sm:text-4xl">Welcome back, {username}!</h2>
        <p className="mt-3 max-w-lg text-green-100">
          Your personalized store is ready. Explore new arrivals and pick up where you left off.
        </p>
        <div className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-4">
          {quickLinks.map((link) => (
            <button
              key={link.label}
              type="button"
              className="rounded-xl bg-white/15 px-4 py-3 text-left text-sm font-medium backdrop-blur-sm transition hover:bg-white/25"
            >
              <span className="mr-2">{link.emoji}</span>
              {link.label}
            </button>
          ))}
        </div>
      </section>

      <section>
        <h3 className="text-xl font-bold text-gray-900">Recommended for you</h3>
        <p className="mt-1 text-sm text-gray-500">Based on popular picks this week</p>
        <div className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {picks.map((product) => (
            <article
              key={product.name}
              className="overflow-hidden rounded-xl border border-gray-200 bg-white shadow-sm transition hover:shadow-md"
            >
              <div className={`h-32 bg-gradient-to-br ${product.color}`} />
              <div className="p-4">
                <h4 className="font-semibold text-gray-900">{product.name}</h4>
                <div className="mt-2 flex items-center justify-between">
                  <span className="text-lg font-bold text-green-700">{product.price}</span>
                  <button
                    type="button"
                    className="rounded-md bg-green-600 px-3 py-1.5 text-xs font-semibold text-white hover:bg-green-700"
                  >
                    Add to cart
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="grid gap-4 sm:grid-cols-3">
        {[
          { title: "Free delivery", desc: "Eligible on your next order over $50" },
          { title: "Member perks", desc: "Early access to sales & new drops" },
          { title: "Track orders", desc: "Real-time updates on every purchase" },
        ].map((item) => (
          <div key={item.title} className="rounded-xl border border-gray-200 bg-white p-5 shadow-sm">
            <h4 className="font-semibold text-gray-900">{item.title}</h4>
            <p className="mt-1 text-sm text-gray-500">{item.desc}</p>
          </div>
        ))}
      </section>
    </div>
  );
}
