"use client"

import { usePathname, useRouter, useSearchParams } from "next/navigation"
import { HttpTypes } from "@medusajs/types"
import { convertToLocale } from "@lib/util/money"
import { paymentInfoMap } from "@lib/constants"
import PaymentButton from "../payment-button"
import { MapPin, Truck, CreditCard, Lock, Sparkles, RefreshCw } from "lucide-react"

const Review = ({ cart }: { cart: HttpTypes.StoreCart }) => {
  const searchParams = useSearchParams()
  const router = useRouter()
  const pathname = usePathname()

  const isOpen = searchParams.get("step") === "review"

  const paidByGiftcard = !!(
    (cart as unknown as Record<string, unknown>)?.gift_cards &&
    ((cart as unknown as Record<string, unknown>)?.gift_cards as unknown[])?.length > 0 &&
    cart?.total === 0
  )

  const previousStepsCompleted =
    cart.shipping_address &&
    (cart.shipping_methods?.length ?? 0) > 0 &&
    (cart.payment_collection || paidByGiftcard)

  const activeSession = cart.payment_collection?.payment_sessions?.find(
    (paymentSession) => paymentSession.status === "pending"
  )

  const handleEditStep = (step: string) => {
    router.push(`${pathname}?step=${step}`, { scroll: false })
  }

  return (
    <section
      className={`rounded-2xl border transition-all duration-200 ${
        isOpen
          ? "border-neutral-900/90 bg-white shadow-sm ring-1 ring-neutral-950/5"
          : !previousStepsCompleted
          ? "border-neutral-200/60 bg-neutral-50/50 opacity-60 pointer-events-none"
          : "border-neutral-200/80 bg-white"
      } p-6 sm:p-8`}
    >
      {/* Header */}
      <div className="flex flex-row items-center justify-between">
        <div className="flex items-center gap-3">
          <div
            className={`w-7 h-7 rounded-full flex items-center justify-center text-xs font-bold ${
              isOpen
                ? "bg-neutral-950 text-white"
                : "bg-neutral-100 text-neutral-500"
            }`}
          >
            4
          </div>
          <div>
            <h2 className="text-base sm:text-lg font-bold text-neutral-950 tracking-tight">
              Order Review & Confirmation
            </h2>
            <p className="text-xs text-neutral-500">
              {isOpen
                ? "Final check of your details before completing order"
                : "Verify order specifications"}
            </p>
          </div>
        </div>
      </div>

      {isOpen && previousStepsCompleted && (
        <div className="mt-6 pt-6 border-t border-neutral-100 space-y-6">
          {/* Quick Recap Cards */}
          <div className="rounded-xl border border-neutral-200/80 bg-neutral-50/60 divide-y divide-neutral-200/60 text-xs">
            {/* Contact & Shipping */}
            <div className="p-4 flex items-start justify-between gap-4">
              <div className="flex items-start gap-3">
                <MapPin className="w-4 h-4 text-[#cda434] shrink-0 mt-0.5" />
                <div>
                  <p className="font-bold text-neutral-900">Ship To</p>
                  <p className="text-neutral-600 mt-0.5">
                    {cart.shipping_address?.first_name}{" "}
                    {cart.shipping_address?.last_name} • {cart.shipping_address?.phone}
                  </p>
                  <p className="text-neutral-500 mt-0.5">
                    {cart.shipping_address?.address_1}, {cart.shipping_address?.city}
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => handleEditStep("address")}
                className="text-xs font-semibold text-neutral-900 underline hover:text-[#cda434] transition-colors"
              >
                Change
              </button>
            </div>

            {/* Delivery Method */}
            <div className="p-4 flex items-start justify-between gap-4">
              <div className="flex items-start gap-3">
                <Truck className="w-4 h-4 text-[#cda434] shrink-0 mt-0.5" />
                <div>
                  <p className="font-bold text-neutral-900">Method</p>
                  <p className="text-neutral-600 mt-0.5">
                    {cart.shipping_methods?.at(-1)?.name} •{" "}
                    {cart.shipping_methods?.at(-1)?.amount === 0
                      ? "Free Delivery"
                      : convertToLocale({
                          amount: cart.shipping_methods?.at(-1)?.amount ?? 0,
                          currency_code: cart.currency_code,
                        })}
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => handleEditStep("delivery")}
                className="text-xs font-semibold text-neutral-900 underline hover:text-[#cda434] transition-colors"
              >
                Change
              </button>
            </div>

            {/* Payment Method */}
            <div className="p-4 flex items-start justify-between gap-4">
              <div className="flex items-start gap-3">
                <CreditCard className="w-4 h-4 text-[#cda434] shrink-0 mt-0.5" />
                <div>
                  <p className="font-bold text-neutral-900">Payment</p>
                  <p className="text-neutral-600 mt-0.5">
                    {activeSession?.provider_id
                      ? paymentInfoMap[activeSession.provider_id]?.title || activeSession.provider_id
                      : "Selected payment method"}
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => handleEditStep("payment")}
                className="text-xs font-semibold text-neutral-900 underline hover:text-[#cda434] transition-colors"
              >
                Change
              </button>
            </div>
          </div>

          {/* Legal Acceptance Notice */}
          <div className="rounded-xl bg-neutral-50/50 p-4 border border-neutral-200/50 text-[11px] text-neutral-500 leading-relaxed">
            By clicking <strong className="text-neutral-800">Place Order</strong>, you confirm that you have read and agree to Sasa by Sakshi&apos;s{" "}
            <a href="/terms" target="_blank" className="underline hover:text-black">Terms of Service</a>,{" "}
            <a href="/help/shipping" target="_blank" className="underline hover:text-black">Delivery Terms</a>, and{" "}
            <a href="/privacy" target="_blank" className="underline hover:text-black">Privacy Policy</a>.
          </div>

          {/* Primary Action Button */}
          <div className="pt-2">
            <PaymentButton cart={cart} data-testid="submit-order-button" />
          </div>

          {/* Trust Guarantees Seal */}
          <div className="flex items-center justify-center gap-4 text-[11px] text-neutral-400 font-medium pt-2">
            <span className="flex items-center gap-1.5">
              <Lock className="w-3.5 h-3.5 text-neutral-500" /> 256-Bit Encrypted
            </span>
            <span>•</span>
            <span className="flex items-center gap-1.5">
              <Sparkles className="w-3.5 h-3.5 text-[#cda434]" /> Artisanal Quality
            </span>
            <span>•</span>
            <span className="flex items-center gap-1.5">
              <RefreshCw className="w-3.5 h-3.5 text-neutral-500" /> Easy Exchange
            </span>
          </div>
        </div>
      )}
    </section>
  )
}

export default Review
