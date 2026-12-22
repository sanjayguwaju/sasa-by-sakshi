import ItemsPreviewTemplate from "@modules/cart/templates/preview"
import DiscountCode from "@modules/checkout/components/discount-code"
import CartTotals from "@modules/common/components/cart-totals"
import { HttpTypes } from "@medusajs/types"
import { BRAND } from "@lib/constants/brand"
import { Sparkles, Banknote, RefreshCw, MessageCircle } from "lucide-react"

const CheckoutSummary = ({ cart }: { cart: HttpTypes.StoreCart }) => {
  const totalItems =
    cart.items?.reduce((acc, item) => acc + item.quantity, 0) || 0

  const whatsappUrl = `https://wa.me/${BRAND.whatsappNumber.replace(/[^0-9]/g, "")}?text=${encodeURIComponent("Hello Sasa by Sakshi! I have an inquiry about my checkout order.")}`

  return (
    <aside className="sticky top-24 w-full">
      <div className="w-full bg-[#fbfaf8] border border-neutral-200/90 rounded-2xl p-6 sm:p-7 shadow-xs flex flex-col gap-y-5">
        {/* Header */}
        <div className="flex items-center justify-between pb-4 border-b border-neutral-200/70">
          <div className="flex items-center gap-2.5">
            <h2 className="text-base sm:text-lg font-bold text-neutral-950 tracking-tight">
              Order Summary
            </h2>
            <span className="px-2.5 py-0.5 rounded-full bg-neutral-200/80 text-neutral-800 text-[11px] font-bold">
              {totalItems} {totalItems === 1 ? "item" : "items"}
            </span>
          </div>
        </div>

        {/* Items List Preview */}
        <div className="max-h-[360px] overflow-y-auto no-scrollbar pr-1 -mr-1">
          <ItemsPreviewTemplate cart={cart} />
        </div>

        {/* Promotion Code */}
        <div className="pt-3 border-t border-neutral-200/70">
          <DiscountCode cart={cart} />
        </div>

        {/* Totals Breakdown */}
        <div className="pt-4 border-t border-neutral-200/70">
          <CartTotals totals={cart} />
        </div>

        {/* Artisanal Trust Grid */}
        <div className="mt-2 pt-4 border-t border-neutral-200/70 grid grid-cols-2 gap-2.5 text-[11px] text-neutral-600">
          <div className="flex items-center gap-2.5 bg-white/80 rounded-xl p-2.5 border border-neutral-200/60 shadow-2xs">
            <Sparkles className="w-4 h-4 text-[#cda434] shrink-0" />
            <div className="leading-tight">
              <p className="font-bold text-neutral-800">Made in Nepal</p>
              <p className="text-[10px] text-neutral-400">Artisanal finish</p>
            </div>
          </div>
          <div className="flex items-center gap-2.5 bg-white/80 rounded-xl p-2.5 border border-neutral-200/60 shadow-2xs">
            <Banknote className="w-4 h-4 text-emerald-600 shrink-0" />
            <div className="leading-tight">
              <p className="font-bold text-neutral-800">Cash on Delivery</p>
              <p className="text-[10px] text-neutral-400">Doorstep payment</p>
            </div>
          </div>
          <div className="flex items-center gap-2.5 bg-white/80 rounded-xl p-2.5 border border-neutral-200/60 shadow-2xs">
            <RefreshCw className="w-4 h-4 text-amber-600 shrink-0" />
            <div className="leading-tight">
              <p className="font-bold text-neutral-800">Easy Exchange</p>
              <p className="text-[10px] text-neutral-400">7-day sizing policy</p>
            </div>
          </div>
          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2.5 bg-white/80 hover:bg-emerald-50/60 rounded-xl p-2.5 border border-neutral-200/60 hover:border-emerald-200 transition-colors shadow-2xs group"
          >
            <MessageCircle className="w-4 h-4 text-[#25D366] shrink-0 group-hover:scale-110 transition-transform" />
            <div className="leading-tight">
              <p className="font-bold text-neutral-800 group-hover:text-emerald-800">
                WhatsApp Help
              </p>
              <p className="text-[10px] text-neutral-400">Styling concierge</p>
            </div>
          </a>
        </div>
      </div>
    </aside>
  )
}

export default CheckoutSummary
