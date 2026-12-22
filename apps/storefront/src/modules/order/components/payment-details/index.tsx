import { isStripeLike, paymentInfoMap } from "@lib/constants"
import { convertToLocale } from "@lib/util/money"
import { HttpTypes } from "@medusajs/types"

type PaymentDetailsProps = {
  order: HttpTypes.StoreOrder
}

const PaymentDetails = ({ order }: PaymentDetailsProps) => {
  const payment = order.payment_collections?.[0]?.payments?.[0]
  const providerInfo = payment ? paymentInfoMap[payment.provider_id] : null
  const isCOD = payment?.provider_id?.includes("manual") || payment?.provider_id?.includes("cod")

  return (
    <div className="my-6">
      <div className="flex items-center gap-2 mb-4">
        <span className="w-1.5 h-1.5 rounded-full bg-[#cda434]" />
        <h3
          className="text-base sm:text-lg font-bold uppercase tracking-wider text-black"
          style={{ fontFamily: "'Georgia', 'Times New Roman', serif" }}
        >
          Payment & Billing
        </h3>
      </div>

      <div className="bg-[#faf9f7] border border-gray-200/80 rounded-xl p-5">
        {payment ? (
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-lg bg-white border border-gray-200 flex items-center justify-center text-gray-800 shadow-sm flex-shrink-0">
                {providerInfo?.icon || (
                  <span className="text-xs font-bold text-[#cda434]">NPR</span>
                )}
              </div>
              <div>
                <span className="text-[10px] uppercase font-bold tracking-wider text-gray-400 block">
                  Method
                </span>
                <span
                  className="text-sm font-semibold text-gray-900"
                  data-testid="payment-method"
                >
                  {providerInfo?.title || (isCOD ? "Cash on Delivery" : "Digital Payment")}
                </span>
              </div>
            </div>

            <div className="sm:text-right">
              <span className="text-[10px] uppercase font-bold tracking-wider text-gray-400 block">
                {isCOD ? "Amount Payable at Delivery" : "Amount Paid"}
              </span>
              <span
                className="text-sm font-semibold text-gray-900"
                data-testid="payment-amount"
              >
                {isStripeLike(payment.provider_id) && payment.data?.card_last4
                  ? `Card ending in ${payment.data.card_last4}`
                  : convertToLocale({
                      amount: payment.amount,
                      currency_code: order.currency_code,
                    })}
              </span>
              {payment.created_at && (
                <span className="block text-[11px] text-gray-500 mt-0.5">
                  {new Date(payment.created_at).toLocaleDateString("en-US", {
                    month: "short",
                    day: "numeric",
                    hour: "numeric",
                    minute: "numeric",
                  })}
                </span>
              )}
            </div>
          </div>
        ) : (
          <div className="flex items-center justify-between">
            <span className="text-sm font-medium text-gray-700">
              Payment pending or arranged upon delivery.
            </span>
            <span
              className="text-sm font-bold text-gray-900"
              data-testid="payment-amount"
            >
              {convertToLocale({
                amount: order.total,
                currency_code: order.currency_code,
              })}
            </span>
          </div>
        )}
      </div>
    </div>
  )
}

export default PaymentDetails
