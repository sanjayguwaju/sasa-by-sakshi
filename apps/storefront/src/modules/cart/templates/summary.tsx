"use client"

import CartTotals from "@modules/common/components/cart-totals"
import DiscountCode from "@modules/checkout/components/discount-code"
import LocalizedClientLink from "@modules/common/components/localized-client-link"
import { HttpTypes } from "@medusajs/types"

type SummaryProps = {
  cart: HttpTypes.StoreCart
}

function getCheckoutStep(cart: HttpTypes.StoreCart) {
  if (!cart?.shipping_address?.address_1 || !cart.email) {
    return "address"
  } else if (cart?.shipping_methods?.length === 0) {
    return "delivery"
  } else {
    return "payment"
  }
}

const Summary = ({ cart }: SummaryProps) => {
  const step = getCheckoutStep(cart)

  return (
    <div className="bg-[#faf9f7] border border-gray-200/80 rounded-2xl p-6 sm:p-7 shadow-xs">
      <div className="flex items-center gap-2 mb-4 pb-3 border-b border-gray-200/60">
        <span className="w-1.5 h-1.5 rounded-full bg-[#cda434]" />
        <h2
          className="text-base sm:text-lg font-bold uppercase tracking-wider text-black"
          style={{ fontFamily: "'Georgia', 'Times New Roman', serif" }}
        >
          Order Summary
        </h2>
      </div>

      <div className="mb-4">
        <DiscountCode cart={cart} />
      </div>

      <div className="pt-2 border-t border-gray-200/60 mb-6">
        <CartTotals totals={cart} />
      </div>

      <LocalizedClientLink
        href={"/checkout?step=" + step}
        data-testid="checkout-button"
        className="block w-full"
      >
        <button className="w-full py-4 px-6 rounded-md bg-black text-white text-xs font-semibold uppercase tracking-[0.2em] hover:bg-[#1f1f1f] active:scale-[0.99] transition-all flex items-center justify-center gap-2 shadow-sm group">
          <span>Proceed to Checkout</span>
          <svg
            className="w-4 h-4 stroke-current transform group-hover:translate-x-0.5 transition-transform"
            fill="none"
            viewBox="0 0 24 24"
            strokeWidth={2}
          >
            <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 4.5L21 12m0 0l-7.5 7.5M21 12H3" />
          </svg>
        </button>
      </LocalizedClientLink>

      {/* Trust Badges */}
      <div className="mt-6 pt-5 border-t border-gray-200/60 space-y-2.5 text-[11px] text-gray-500">
        <div className="flex items-center gap-2">
          <svg className="w-3.5 h-3.5 text-emerald-600 flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
          </svg>
          <span>100% Authentic Handcrafted Atelier Garments</span>
        </div>
        <div className="flex items-center gap-2">
          <svg className="w-3.5 h-3.5 text-emerald-600 flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
          </svg>
          <span>Cash on Delivery Available Across Nepal</span>
        </div>
        <div className="flex items-center gap-2">
          <svg className="w-3.5 h-3.5 text-emerald-600 flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
          </svg>
          <span>24–48h Delivery within Kathmandu Valley</span>
        </div>
      </div>
    </div>
  )
}

export default Summary
