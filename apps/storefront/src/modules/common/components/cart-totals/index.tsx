"use client"

import { convertToLocale } from "@lib/util/money"
import React from "react"

type CartTotalsProps = {
  totals: {
    total?: number | null
    subtotal?: number | null
    tax_total?: number | null
    currency_code: string
    item_subtotal?: number | null
    shipping_subtotal?: number | null
    discount_subtotal?: number | null
  }
}

const CartTotals: React.FC<CartTotalsProps> = ({ totals }) => {
  const {
    currency_code,
    total,
    tax_total,
    item_subtotal,
    shipping_subtotal,
    discount_subtotal,
  } = totals

  return (
    <div className="w-full">
      <div className="flex flex-col gap-y-2.5 text-xs text-neutral-600">
        <div className="flex items-center justify-between">
          <span>Subtotal</span>
          <span
            className="font-medium text-neutral-900"
            data-testid="cart-subtotal"
            data-value={item_subtotal || 0}
          >
            {convertToLocale({ amount: item_subtotal ?? 0, currency_code })}
          </span>
        </div>

        <div className="flex items-center justify-between">
          <span>Shipping</span>
          <span
            className="font-medium text-neutral-900"
            data-testid="cart-shipping"
            data-value={shipping_subtotal || 0}
          >
            {shipping_subtotal === 0 ? (
              <span className="text-emerald-700 font-semibold bg-emerald-50 px-2 py-0.5 rounded border border-emerald-200/60">
                FREE
              </span>
            ) : (
              convertToLocale({
                amount: shipping_subtotal ?? 0,
                currency_code,
              })
            )}
          </span>
        </div>

        {!!discount_subtotal && (
          <div className="flex items-center justify-between text-emerald-700 font-medium">
            <span>Promotion Discount</span>
            <span
              data-testid="cart-discount"
              data-value={discount_subtotal || 0}
            >
              -{" "}
              {convertToLocale({
                amount: discount_subtotal ?? 0,
                currency_code,
              })}
            </span>
          </div>
        )}

        <div className="flex justify-between">
          <span>Taxes</span>
          <span
            className="font-medium text-neutral-900"
            data-testid="cart-taxes"
            data-value={tax_total || 0}
          >
            {tax_total === 0
              ? "Included"
              : convertToLocale({ amount: tax_total ?? 0, currency_code })}
          </span>
        </div>
      </div>

      <div className="h-px w-full border-b border-neutral-200/80 my-4" />

      <div className="flex items-baseline justify-between text-neutral-950">
        <div className="flex flex-col">
          <span className="text-sm font-bold tracking-tight">Total</span>
          <span className="text-[10px] text-neutral-400 uppercase font-medium">
            Including all taxes & duties
          </span>
        </div>
        <span
          className="text-xl sm:text-2xl font-black tracking-tight"
          data-testid="cart-total"
          data-value={total || 0}
        >
          {convertToLocale({ amount: total ?? 0, currency_code })}
        </span>
      </div>
    </div>
  )
}

export default CartTotals
