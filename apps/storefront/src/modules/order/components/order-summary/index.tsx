import { convertToLocale } from "@lib/util/money"
import { HttpTypes } from "@medusajs/types"

type OrderSummaryProps = {
  order: HttpTypes.StoreOrder
}

const OrderSummary = ({ order }: OrderSummaryProps) => {
  const getAmount = (amount?: number | null) => {
    if (amount === undefined || amount === null) {
      return "—"
    }

    return convertToLocale({
      amount,
      currency_code: order.currency_code,
    })
  }

  return (
    <div className="bg-[#faf9f7] border border-gray-200/80 rounded-2xl p-6 sm:p-7">
      <div className="flex items-center gap-2 mb-4 pb-3 border-b border-gray-200/60">
        <span className="w-1.5 h-1.5 rounded-full bg-[#cda434]" />
        <h3
          className="text-base sm:text-lg font-bold uppercase tracking-wider text-black"
          style={{ fontFamily: "'Georgia', 'Times New Roman', serif" }}
        >
          Payment Summary
        </h3>
      </div>

      <div className="space-y-3 text-xs sm:text-sm text-gray-600">
        <div className="flex items-center justify-between">
          <span>Subtotal</span>
          <span className="font-medium text-gray-900">{getAmount(order.subtotal)}</span>
        </div>

        {order.discount_total > 0 && (
          <div className="flex items-center justify-between text-emerald-700">
            <span>Special Atelier Discount</span>
            <span className="font-semibold">- {getAmount(order.discount_total)}</span>
          </div>
        )}

        {order.gift_card_total > 0 && (
          <div className="flex items-center justify-between text-emerald-700">
            <span>Gift Card Balance</span>
            <span className="font-semibold">- {getAmount(order.gift_card_total)}</span>
          </div>
        )}

        <div className="flex items-center justify-between">
          <span>Courier Shipping</span>
          <span className="font-medium text-gray-900">
            {order.shipping_total === 0 ? "Free Delivery" : getAmount(order.shipping_total)}
          </span>
        </div>

        {order.tax_total > 0 && (
          <div className="flex items-center justify-between">
            <span>Applicable Taxes</span>
            <span className="font-medium text-gray-900">{getAmount(order.tax_total)}</span>
          </div>
        )}

        <div className="pt-4 mt-4 border-t border-gray-200/80 flex items-baseline justify-between text-sm sm:text-base">
          <span className="font-bold uppercase tracking-wider text-gray-900">
            Total Amount
          </span>
          <div className="text-right">
            <span className="text-lg sm:text-xl font-bold text-gray-900 tracking-tight block">
              {getAmount(order.total)}
            </span>
            <span className="text-[10px] text-gray-400 uppercase tracking-wider">
              {order.currency_code?.toUpperCase()} · All Taxes Included
            </span>
          </div>
        </div>
      </div>
    </div>
  )
}

export default OrderSummary
