import { HttpTypes } from "@medusajs/types"
import { clx } from "@modules/common/components/ui"

type OrderDetailsProps = {
  order: HttpTypes.StoreOrder
  showStatus?: boolean
}

const OrderDetails = ({ order, showStatus }: OrderDetailsProps) => {
  const formatStatus = (str?: string) => {
    if (!str) return "Pending"
    const formatted = str.split("_").join(" ")
    return formatted.slice(0, 1).toUpperCase() + formatted.slice(1)
  }

  const getStatusColor = (status?: string) => {
    switch (status?.toLowerCase()) {
      case "captured":
      case "fulfilled":
      case "completed":
      case "shipped":
        return "bg-emerald-50 text-emerald-800 border-emerald-200"
      case "awaiting":
      case "not_fulfilled":
      case "requires_action":
        return "bg-amber-50 text-amber-800 border-amber-200"
      case "canceled":
      case "refunded":
        return "bg-rose-50 text-rose-800 border-rose-200"
      default:
        return "bg-gray-50 text-gray-700 border-gray-200"
    }
  }

  return (
    <div className="bg-[#faf9f7] border border-gray-200/80 rounded-xl p-5 sm:p-6 mb-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-gray-200/60">
        <div>
          <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#cda434] block mb-1">
            Official Atelier Receipt
          </span>
          <div className="flex items-baseline gap-2">
            <span className="text-xs uppercase tracking-wider text-gray-500">
              Order
            </span>
            <span
              className="text-lg sm:text-xl font-bold tracking-tight text-gray-900"
              data-testid="order-id"
            >
              #{order.display_id}
            </span>
          </div>
        </div>

        <div className="flex items-center gap-3">
          <div className="text-left sm:text-right">
            <span className="text-[10px] uppercase tracking-wider text-gray-400 block">
              Date Placed
            </span>
            <span
              className="text-xs sm:text-sm font-medium text-gray-800"
              data-testid="order-date"
            >
              {new Date(order.created_at).toLocaleDateString("en-US", {
                year: "numeric",
                month: "short",
                day: "numeric",
              })}
            </span>
          </div>
        </div>
      </div>

      <div className="pt-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs">
        <p className="text-gray-600">
          Receipt details sent to{" "}
          <span
            className="font-semibold text-gray-900"
            data-testid="order-email"
          >
            {order.email}
          </span>
        </p>

        {showStatus && (
          <div className="flex flex-wrap items-center gap-2">
            <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full border text-[11px] font-medium tracking-wide">
              <span className="text-gray-400 uppercase text-[9px] tracking-wider">
                Delivery:
              </span>
              <span
                className={clx(
                  "px-2 py-0.5 rounded-full border text-[10px] font-semibold",
                  getStatusColor(order.fulfillment_status)
                )}
                data-testid="order-status"
              >
                {formatStatus(order.fulfillment_status)}
              </span>
            </div>

            <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full border text-[11px] font-medium tracking-wide">
              <span className="text-gray-400 uppercase text-[9px] tracking-wider">
                Payment:
              </span>
              <span
                className={clx(
                  "px-2 py-0.5 rounded-full border text-[10px] font-semibold",
                  getStatusColor(order.payment_status)
                )}
                data-testid="order-payment-status"
              >
                {formatStatus(order.payment_status)}
              </span>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}

export default OrderDetails
