import { useMemo } from "react"
import Thumbnail from "@modules/products/components/thumbnail"
import LocalizedClientLink from "@modules/common/components/localized-client-link"
import { convertToLocale } from "@lib/util/money"
import { HttpTypes } from "@medusajs/types"

type OrderCardProps = {
  order: HttpTypes.StoreOrder
}

const OrderCard = ({ order }: OrderCardProps) => {
  const numberOfLines = useMemo(() => {
    return (
      order.items?.reduce((acc, item) => {
        return acc + item.quantity
      }, 0) ?? 0
    )
  }, [order])

  const numberOfProducts = useMemo(() => {
    return order.items?.length ?? 0
  }, [order])

  const formatStatus = (str?: string) => {
    if (!str) return "Processing"
    const formatted = str.split("_").join(" ")
    return formatted.slice(0, 1).toUpperCase() + formatted.slice(1)
  }

  return (
    <div
      className="bg-white border border-gray-200/80 rounded-2xl p-5 sm:p-6 shadow-2xs hover:shadow-xs transition-shadow"
      data-testid="order-card"
    >
      {/* Card Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-4 border-b border-gray-100">
        <div>
          <div className="flex items-center gap-2">
            <span className="text-xs uppercase font-bold tracking-wider text-gray-400">
              Order
            </span>
            <span
              className="text-base sm:text-lg font-bold tracking-tight text-gray-950"
              data-testid="order-display-id"
            >
              #{order.display_id}
            </span>
          </div>
          <div className="flex items-center gap-2 text-xs text-gray-500 mt-0.5">
            <span data-testid="order-created-at">
              {new Date(order.created_at).toLocaleDateString("en-US", {
                month: "short",
                day: "numeric",
                year: "numeric",
              })}
            </span>
            <span>·</span>
            <span>{`${numberOfLines} ${numberOfLines > 1 ? "pieces" : "piece"}`}</span>
          </div>
        </div>

        <div className="flex items-center gap-3 self-start sm:self-auto">
          <span className="px-2.5 py-1 rounded-full text-[11px] font-semibold border bg-emerald-50 text-emerald-800 border-emerald-200">
            {formatStatus(order.fulfillment_status)}
          </span>
          <div className="text-right">
            <span
              className="text-base sm:text-lg font-bold text-gray-950"
              data-testid="order-amount"
            >
              {convertToLocale({
                amount: order.total,
                currency_code: order.currency_code,
              })}
            </span>
          </div>
        </div>
      </div>

      {/* Items Grid */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 my-4">
        {order.items?.slice(0, 4).map((i) => {
          return (
            <div
              key={i.id}
              className="flex items-center gap-3 p-2 rounded-lg bg-[#faf9f7] border border-gray-100"
              data-testid="order-item"
            >
              <div className="w-12 h-14 rounded-md overflow-hidden bg-gray-100 flex-shrink-0 border border-gray-200/60">
                <Thumbnail thumbnail={i.thumbnail} images={[]} size="square" />
              </div>
              <div className="min-w-0 flex-1">
                <span
                  className="text-xs font-semibold text-gray-900 truncate block"
                  data-testid="item-title"
                >
                  {i.title}
                </span>
                <span
                  className="text-[11px] text-gray-500 block"
                  data-testid="item-quantity"
                >
                  Qty: {i.quantity}
                </span>
              </div>
            </div>
          )
        })}

        {numberOfProducts > 4 && (
          <div className="flex items-center justify-center p-2 rounded-lg bg-[#faf9f7] border border-dashed border-gray-200 text-xs text-gray-500 font-medium">
            +{numberOfProducts - 4} more pieces
          </div>
        )}
      </div>

      {/* Card Footer */}
      <div className="flex justify-end pt-2 border-t border-gray-100">
        <LocalizedClientLink href={`/account/orders/details/${order.id}`}>
          <button
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-md border border-gray-300 text-black text-xs font-semibold uppercase tracking-wider hover:bg-black hover:text-white hover:border-black transition-all"
            data-testid="order-details-link"
          >
            <span>See Details & Receipt</span>
            <svg
              className="w-3.5 h-3.5 stroke-current"
              fill="none"
              viewBox="0 0 24 24"
              strokeWidth={2}
            >
              <path strokeLinecap="round" strokeLinejoin="round" d="M8.25 4.5l7.5 7.5-7.5 7.5" />
            </svg>
          </button>
        </LocalizedClientLink>
      </div>
    </div>
  )
}

export default OrderCard
