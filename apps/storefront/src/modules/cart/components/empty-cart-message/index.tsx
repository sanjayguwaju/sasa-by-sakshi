import LocalizedClientLink from "@modules/common/components/localized-client-link"

const EmptyCartMessage = () => {
  return (
    <div
      className="py-16 sm:py-24 px-4 flex flex-col items-center justify-center text-center max-w-2xl mx-auto"
      data-testid="empty-cart-message"
    >
      {/* Luxury Bag Icon */}
      <div className="w-16 h-16 sm:w-20 sm:h-20 rounded-full bg-[#faf5e8] border border-[#cda434]/40 flex items-center justify-center text-[#cda434] mb-6 shadow-xs">
        <svg
          className="w-8 h-8 stroke-current"
          fill="none"
          viewBox="0 0 24 24"
          strokeWidth={1.5}
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <path d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" />
        </svg>
      </div>

      <div className="inline-flex items-center gap-2 mb-3">
        <span className="w-1.5 h-1.5 rounded-full bg-[#cda434]" />
        <span className="text-[10px] sm:text-[11px] font-bold tracking-[0.25em] uppercase text-[#cda434]">
          Sasa Atelier Bag
        </span>
      </div>

      <h1
        className="text-2xl sm:text-4xl font-bold uppercase tracking-tight text-gray-950 mb-3"
        style={{ fontFamily: "'Georgia', 'Times New Roman', serif" }}
      >
        Your Shopping Bag is Empty
      </h1>

      <p className="text-xs sm:text-sm text-gray-600 font-light max-w-md mx-auto leading-relaxed mb-8">
        Your bag is waiting for its first bespoke piece. Explore our handcrafted festive kurthas, contemporary ethnic ensembles, and pure silk sets.
      </p>

      <LocalizedClientLink
        href="/store"
        className="px-8 py-3.5 rounded-md bg-black text-white text-xs font-semibold uppercase tracking-[0.2em] hover:bg-gray-800 transition-all shadow-sm"
      >
        Explore Collections
      </LocalizedClientLink>

      {/* Suggested Fast Links */}
      <div className="mt-12 pt-8 border-t border-gray-200/80 w-full">
        <span className="text-[11px] font-bold uppercase tracking-wider text-gray-400 block mb-3">
          Popular Inquiries
        </span>
        <div className="flex flex-wrap items-center justify-center gap-2">
          <LocalizedClientLink
            href="/store"
            className="px-3.5 py-1.5 rounded-full border border-gray-200 bg-white text-xs text-gray-700 hover:border-black hover:text-black transition-colors"
          >
            All Kurthas & Attire
          </LocalizedClientLink>
          <LocalizedClientLink
            href="/categories"
            className="px-3.5 py-1.5 rounded-full border border-gray-200 bg-white text-xs text-gray-700 hover:border-black hover:text-black transition-colors"
          >
            Browse by Category
          </LocalizedClientLink>
          <LocalizedClientLink
            href="/collections"
            className="px-3.5 py-1.5 rounded-full border border-gray-200 bg-white text-xs text-gray-700 hover:border-black hover:text-black transition-colors"
          >
            Curated Edits
          </LocalizedClientLink>
        </div>
      </div>
    </div>
  )
}

export default EmptyCartMessage
