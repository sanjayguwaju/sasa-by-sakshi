"use client"

import OrderCard from "../order-card"
import LocalizedClientLink from "@modules/common/components/localized-client-link"
import { HttpTypes } from "@medusajs/types"

const OrderOverview = ({ orders }: { orders: HttpTypes.StoreOrder[] }) => {
  if (orders?.length) {
    return (
      <div className="flex flex-col gap-y-6 w-full">
        <div className="flex items-center gap-2 pb-2">
          <span className="w-1.5 h-1.5 rounded-full bg-[#cda434]" />
          <h1
            className="text-xl sm:text-2xl font-bold uppercase tracking-tight text-black"
            style={{ fontFamily: "'Georgia', 'Times New Roman', serif" }}
          >
            Your Orders ({orders.length})
          </h1>
        </div>

        <div className="space-y-4">
          {orders.map((o) => (
            <div key={o.id}>
              <OrderCard order={o} />
            </div>
          ))}
        </div>
      </div>
    )
  }

  return (
    <div
      className="w-full flex flex-col items-center justify-center text-center py-16 px-4 bg-[#faf9f7]/60 border border-gray-200/80 rounded-2xl"
      data-testid="no-orders-container"
    >
      <div className="w-16 h-16 rounded-full bg-white border border-[#cda434]/40 flex items-center justify-center text-[#cda434] mb-5 shadow-2xs">
        <svg
          className="w-8 h-8 stroke-current"
          fill="none"
          viewBox="0 0 24 24"
          strokeWidth={1.5}
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            d="M20.25 7.5l-.625 10.632a2.25 2.25 0 01-2.247 2.118H6.622a2.25 2.25 0 01-2.247-2.118L3.75 7.5M10 11.25h4M3.375 7.5h17.25c.621 0 1.125-.504 1.125-1.125v-1.5c0-.621-.504-1.125-1.125-1.125H3.375c-.621 0-1.125.504-1.125 1.125v1.5c0 .621.504 1.125 1.125 1.125z"
          />
        </svg>
      </div>

      <div className="inline-flex items-center gap-1.5 mb-2">
        <span className="w-1.5 h-1.5 rounded-full bg-[#cda434]" />
        <span className="text-[10px] uppercase font-bold tracking-[0.2em] text-[#cda434]">
          Atelier History
        </span>
      </div>

      <h2
        className="text-xl sm:text-2xl font-bold uppercase tracking-tight text-gray-950 mb-2"
        style={{ fontFamily: "'Georgia', 'Times New Roman', serif" }}
      >
        No Orders Placed Yet
      </h2>

      <p className="text-xs sm:text-sm text-gray-600 font-light max-w-sm mx-auto leading-relaxed mb-6">
        When you purchase your handcrafted kurthas and bespoke sets, your dispatch progress and receipts will appear here.
      </p>

      <LocalizedClientLink href="/store">
        <button
          className="px-6 py-3 rounded-md bg-black text-white text-xs font-semibold uppercase tracking-[0.15em] hover:bg-gray-800 transition-all shadow-xs"
          data-testid="continue-shopping-button"
        >
          Explore Collections
        </button>
      </LocalizedClientLink>
    </div>
  )
}

export default OrderOverview
