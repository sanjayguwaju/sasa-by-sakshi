import { convertToLocale } from "@lib/util/money"
import { HttpTypes } from "@medusajs/types"
import { Zap, Package } from "lucide-react"

type ShippingDetailsProps = {
  order: HttpTypes.StoreOrder
}

const ShippingDetails = ({ order }: ShippingDetailsProps) => {
  const shippingMethod = order.shipping_methods?.[0] as { name?: string; total?: number } | undefined
  const isKathmandu =
    order.shipping_address?.city?.toLowerCase().includes("kathmandu") ||
    order.shipping_address?.city?.toLowerCase().includes("lalitpur") ||
    order.shipping_address?.city?.toLowerCase().includes("bhaktapur")

  return (
    <div className="my-6">
      <div className="flex items-center gap-2 mb-4">
        <span className="w-1.5 h-1.5 rounded-full bg-[#cda434]" />
        <h3
          className="text-base sm:text-lg font-bold uppercase tracking-wider text-black"
          style={{ fontFamily: "'Georgia', 'Times New Roman', serif" }}
        >
          Delivery & Destination
        </h3>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {/* Shipping Address */}
        <div
          className="bg-[#faf9f7] border border-gray-200/80 rounded-xl p-4 flex flex-col justify-between"
          data-testid="shipping-address-summary"
        >
          <div>
            <span className="text-[10px] font-bold uppercase tracking-[0.15em] text-[#cda434] block mb-2">
              Shipping Address
            </span>
            <p className="text-sm font-semibold text-gray-900">
              {order.shipping_address?.first_name} {order.shipping_address?.last_name}
            </p>
            <p className="text-xs text-gray-600 mt-1 leading-relaxed">
              {order.shipping_address?.address_1}
              {order.shipping_address?.address_2 ? `, ${order.shipping_address.address_2}` : ""}
            </p>
            <p className="text-xs text-gray-600">
              {order.shipping_address?.city}
              {order.shipping_address?.postal_code ? ` - ${order.shipping_address.postal_code}` : ""}
            </p>
            <p className="text-[11px] font-medium text-gray-500 uppercase mt-1">
              {order.shipping_address?.country_code?.toUpperCase()}
            </p>
          </div>
        </div>

        {/* Contact Information */}
        <div
          className="bg-[#faf9f7] border border-gray-200/80 rounded-xl p-4 flex flex-col justify-between"
          data-testid="shipping-contact-summary"
        >
          <div>
            <span className="text-[10px] font-bold uppercase tracking-[0.15em] text-[#cda434] block mb-2">
              Contact Details
            </span>
            <div className="space-y-2 text-xs">
              <div>
                <span className="text-gray-400 block text-[10px] uppercase">Phone</span>
                <span className="font-medium text-gray-800">
                  {order.shipping_address?.phone || "Not provided"}
                </span>
              </div>
              <div>
                <span className="text-gray-400 block text-[10px] uppercase">Email</span>
                <span className="font-medium text-gray-800 break-all">{order.email}</span>
              </div>
            </div>
          </div>
        </div>

        {/* Delivery Method */}
        <div
          className="bg-[#faf9f7] border border-gray-200/80 rounded-xl p-4 flex flex-col justify-between"
          data-testid="shipping-method-summary"
        >
          <div>
            <span className="text-[10px] font-bold uppercase tracking-[0.15em] text-[#cda434] block mb-2">
              Delivery Method
            </span>
            <p className="text-sm font-semibold text-gray-900">
              {shippingMethod?.name || "Standard Delivery"}
            </p>
            <p className="text-xs text-gray-600 mt-1">
              Cost:{" "}
              <span className="font-medium text-gray-900">
                {convertToLocale({
                  amount: shippingMethod?.total ?? 0,
                  currency_code: order.currency_code,
                })}
              </span>
            </p>
            <div className="mt-3 pt-2 border-t border-gray-200/60 text-[11px] text-gray-500">
              {isKathmandu ? (
                <span className="text-emerald-700 font-medium inline-flex items-center gap-1.5">
                  <Zap className="w-3.5 h-3.5 shrink-0 text-emerald-600" />
                  Kathmandu Valley: 24–48h courier dispatch
                </span>
              ) : (
                <span className="text-gray-600 inline-flex items-center gap-1.5">
                  <Package className="w-3.5 h-3.5 shrink-0 text-[#cda434]" />
                  Nepal Express: 2–4 business days delivery
                </span>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default ShippingDetails
