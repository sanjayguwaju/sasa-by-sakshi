import { Metadata } from "next"
import LocalizedClientLink from "@modules/common/components/localized-client-link"

export const metadata: Metadata = {
  title: "Checkout | Sasa by Sakshi",
  description: "The checkout session is unavailable or has expired.",
}

export default function CheckoutNotFound() {
  return (
    <div className="flex flex-col items-center justify-center min-h-[60vh] px-4 py-16 text-center">
      <div className="max-w-md w-full bg-[#faf9f7] border border-neutral-200/80 rounded-2xl p-8 sm:p-10 shadow-xs">
        {/* Boutique Indicator */}
        <div className="inline-flex items-center gap-1.5 mb-3">
          <span className="w-1.5 h-1.5 rounded-full bg-[#cda434]" />
          <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#cda434]">
            Checkout Session
          </span>
        </div>

        <h1 
          className="text-2xl sm:text-3xl font-bold uppercase tracking-tight text-neutral-950 mb-3"
          style={{ fontFamily: "'Georgia', 'Times New Roman', serif" }}
        >
          Session Expired
        </h1>

        <p className="text-xs sm:text-sm text-neutral-600 font-light leading-relaxed mb-8">
          This checkout session has expired or the order has already been finalized. You can easily access your current bag or browse our newest ethnic edits.
        </p>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
          <LocalizedClientLink
            href="/cart"
            className="w-full sm:w-auto px-6 py-3 bg-black text-white hover:bg-[#cda434] transition-colors rounded-sm text-xs font-semibold uppercase tracking-wider"
          >
            Review Shopping Bag
          </LocalizedClientLink>
          <LocalizedClientLink
            href="/"
            className="w-full sm:w-auto px-6 py-3 border border-neutral-300 text-neutral-800 hover:bg-neutral-100 transition-colors rounded-sm text-xs font-semibold uppercase tracking-wider"
          >
            Return to Boutique
          </LocalizedClientLink>
        </div>
      </div>
    </div>
  )
}
