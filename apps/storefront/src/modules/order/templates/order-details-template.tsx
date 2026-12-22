"use client"

import { HttpTypes } from "@medusajs/types"
import LocalizedClientLink from "@modules/common/components/localized-client-link"
import Help from "@modules/order/components/help"
import Items from "@modules/order/components/items"
import OrderDetails from "@modules/order/components/order-details"
import OrderSummary from "@modules/order/components/order-summary"
import ShippingDetails from "@modules/order/components/shipping-details"
import React from "react"

type OrderDetailsTemplateProps = {
  order: HttpTypes.StoreOrder
}

const OrderDetailsTemplate: React.FC<OrderDetailsTemplateProps> = ({
  order,
}) => {
  return (
    <div className="flex flex-col justify-center gap-y-6 max-w-5xl mx-auto">
      {/* Navigation & Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-gray-200">
        <div>
          <div className="inline-flex items-center gap-2 mb-1">
            <span className="w-1.5 h-1.5 rounded-full bg-[#cda434]" />
            <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#cda434]">
              Member Order
            </span>
          </div>
          <h1
            className="text-2xl sm:text-3xl font-bold uppercase tracking-tight text-black"
            style={{ fontFamily: "'Georgia', 'Times New Roman', serif" }}
          >
            Order #{order.display_id}
          </h1>
        </div>

        <LocalizedClientLink
          href="/account/orders"
          className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-gray-600 hover:text-black transition-colors"
          data-testid="back-to-overview-button"
        >
          <svg
            className="w-4 h-4 stroke-current"
            fill="none"
            viewBox="0 0 24 24"
            strokeWidth={2}
          >
            <path strokeLinecap="round" strokeLinejoin="round" d="M10.5 19.5L3 12m0 0l7.5-7.5M3 12h18" />
          </svg>
          Back to Order History
        </LocalizedClientLink>
      </div>

      <div
        className="flex flex-col gap-6 w-full"
        data-testid="order-details-container"
      >
        <OrderDetails order={order} showStatus />

        <div className="grid grid-cols-1 lg:grid-cols-[1fr_360px] gap-8">
          <div className="bg-white border border-gray-200/80 rounded-2xl p-6 sm:p-8 shadow-sm">
            <div className="flex items-center gap-2 mb-2">
              <span className="w-1.5 h-1.5 rounded-full bg-[#cda434]" />
              <h2
                className="text-lg font-bold uppercase tracking-wider text-black"
                style={{ fontFamily: "'Georgia', 'Times New Roman', serif" }}
              >
                Ordered Pieces
              </h2>
            </div>
            <Items order={order} />
            <ShippingDetails order={order} />
          </div>

          <div className="space-y-6">
            <OrderSummary order={order} />
          </div>
        </div>

        <Help />
      </div>
    </div>
  )
}

export default OrderDetailsTemplate
