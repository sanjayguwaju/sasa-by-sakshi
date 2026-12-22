"use client"
import { RadioGroup } from "@headlessui/react"
import { isStripeLike, paymentInfoMap } from "@lib/constants"
import { initiatePaymentSession } from "@lib/data/cart"
import { CheckCircleSolid, CreditCard } from "@medusajs/icons"
import ErrorMessage from "@modules/checkout/components/error-message"
import PaymentContainer, {
  StripeCardContainer,
} from "@modules/checkout/components/payment-container"
import Divider from "@modules/common/components/divider"
import {
  Button,
  Container,
  Heading,
  Text,
  clx,
} from "@modules/common/components/ui"
import { HttpTypes } from "@medusajs/types"
import { usePathname, useRouter, useSearchParams } from "next/navigation"
import { useCallback, useEffect, useState } from "react"
import { Gift } from "lucide-react"

const Payment = ({
  cart,
  availablePaymentMethods,
}: {
  cart: HttpTypes.StoreCart
  availablePaymentMethods: { id: string }[]
}) => {
  const activeSession = cart.payment_collection?.payment_sessions?.find(
    (paymentSession) => paymentSession.status === "pending"
  )

  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [cardBrand, setCardBrand] = useState<string | null>(null)
  const [cardComplete, setCardComplete] = useState(false)
  const [selectedPaymentMethod, setSelectedPaymentMethod] = useState(
    activeSession?.provider_id ?? ""
  )

  const searchParams = useSearchParams()
  const router = useRouter()
  const pathname = usePathname()

  const isOpen = searchParams.get("step") === "payment"

  const setPaymentMethod = async (method: string) => {
    setError(null)
    setSelectedPaymentMethod(method)
    if (isStripeLike(method)) {
      await initiatePaymentSession(cart, {
        provider_id: method,
      })
    }
  }

  const paidByGiftcard = !!(
    (cart as unknown as Record<string, unknown>)?.gift_cards && ((cart as unknown as Record<string, unknown>)?.gift_cards as unknown[])?.length > 0 && cart?.total === 0
  )

  const paymentReady =
    (activeSession && (cart?.shipping_methods?.length ?? 0) !== 0) || paidByGiftcard

  const createQueryString = useCallback(
    (name: string, value: string) => {
      const params = new URLSearchParams(searchParams)
      params.set(name, value)

      return params.toString()
    },
    [searchParams]
  )

  const handleEdit = () => {
    router.push(pathname + "?" + createQueryString("step", "payment"), {
      scroll: false,
    })
  }

  const handleSubmit = async () => {
    setIsLoading(true)
    try {
      const shouldInputCard =
        isStripeLike(selectedPaymentMethod) && !activeSession

      const checkActiveSession =
        activeSession?.provider_id === selectedPaymentMethod

      if (!checkActiveSession) {
        await initiatePaymentSession(cart, {
          provider_id: selectedPaymentMethod,
        })
      }

      if (!shouldInputCard) {
        return router.push(
          pathname + "?" + createQueryString("step", "review"),
          {
            scroll: false,
          }
        )
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : String(err))
    } finally {
      setIsLoading(false)
    }
  }

  useEffect(() => {
    setError(null)
  }, [isOpen])

  const hasAddressAndDelivery =
    !!(cart?.shipping_address?.address_1 && cart?.email) &&
    (cart?.shipping_methods?.length ?? 0) > 0

  return (
    <section
      className={`rounded-2xl border transition-all duration-200 ${
        isOpen
          ? "border-neutral-900/90 bg-white shadow-sm ring-1 ring-neutral-950/5"
          : !hasAddressAndDelivery
          ? "border-neutral-200/60 bg-neutral-50/50 opacity-60 pointer-events-none"
          : "border-neutral-200/80 bg-white"
      } p-6 sm:p-8`}
    >
      {/* Header */}
      <div className="flex flex-row items-center justify-between">
        <div className="flex items-center gap-3">
          <div
            className={`w-7 h-7 rounded-full flex items-center justify-center text-xs font-bold ${
              !isOpen && paymentReady
                ? "bg-[#cda434] text-neutral-950"
                : isOpen
                ? "bg-neutral-950 text-white"
                : "bg-neutral-100 text-neutral-500"
            }`}
          >
            {!isOpen && paymentReady ? (
              <svg
                className="w-4 h-4 stroke-current"
                fill="none"
                viewBox="0 0 24 24"
                strokeWidth={2.5}
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M5 13l4 4L19 7"
                />
              </svg>
            ) : (
              "3"
            )}
          </div>
          <div>
            <h2 className="text-base sm:text-lg font-bold text-neutral-950 tracking-tight">
              Payment Method
            </h2>
            <p className="text-xs text-neutral-500">
              {isOpen
                ? "Choose Cash on Delivery, eSewa, Khalti, or Card"
                : "Secure transaction method"}
            </p>
          </div>
        </div>

        {!isOpen && paymentReady && (
          <button
            onClick={handleEdit}
            className="px-3.5 py-1.5 text-xs font-semibold rounded-full border border-neutral-300 text-neutral-700 hover:border-black hover:bg-neutral-950 hover:text-white transition-all shadow-2xs"
            data-testid="edit-payment-button"
          >
            Edit
          </button>
        )}
      </div>

      <div className="mt-6 pt-6 border-t border-neutral-100">
        <div className={isOpen ? "block" : "hidden"}>
          {!paidByGiftcard && availablePaymentMethods?.length && (
            <RadioGroup
              value={selectedPaymentMethod}
              onChange={(value: string) => setPaymentMethod(value)}
              className="space-y-3"
            >
              {availablePaymentMethods.map((paymentMethod) => (
                <div key={paymentMethod.id}>
                  {isStripeLike(paymentMethod.id) ? (
                    <StripeCardContainer
                      paymentProviderId={paymentMethod.id}
                      selectedPaymentOptionId={selectedPaymentMethod}
                      paymentInfoMap={paymentInfoMap}
                      setCardBrand={setCardBrand}
                      setError={setError}
                      setCardComplete={setCardComplete}
                    />
                  ) : (
                    <PaymentContainer
                      paymentInfoMap={paymentInfoMap}
                      paymentProviderId={paymentMethod.id}
                      selectedPaymentOptionId={selectedPaymentMethod}
                    />
                  )}
                </div>
              ))}
            </RadioGroup>
          )}

          {paidByGiftcard && (
            <div className="bg-neutral-50/70 rounded-xl p-4 border border-neutral-200/60 flex items-center gap-3">
              <div className="w-9 h-9 rounded-full bg-amber-50 border border-amber-200/60 flex items-center justify-center shrink-0">
                <Gift className="w-4 h-4 text-[#cda434]" />
              </div>
              <div>
                <p className="font-bold text-neutral-900 text-sm">Gift Card Applied</p>
                <p className="text-neutral-500 text-xs" data-testid="payment-method-summary">
                  Full balance paid with gift card
                </p>
              </div>
            </div>
          )}

          <div className="mt-6 pt-4 border-t border-neutral-100">
            <ErrorMessage
              error={error}
              data-testid="payment-method-error-message"
            />

            <Button
              size="large"
              className="w-full sm:w-auto min-w-[220px] bg-neutral-950 hover:bg-[#cda434] text-white hover:text-neutral-950 transition-all font-semibold text-xs uppercase tracking-widest py-3.5 px-8 rounded-xl shadow-sm"
              onClick={handleSubmit}
              isLoading={isLoading}
              disabled={
                (isStripeLike(selectedPaymentMethod) && !cardComplete) ||
                (!selectedPaymentMethod && !paidByGiftcard)
              }
              data-testid="submit-payment-button"
            >
              {!activeSession && isStripeLike(selectedPaymentMethod)
                ? "Enter Card Details"
                : "Continue to Review →"}
            </Button>
          </div>
        </div>

        <div className={isOpen ? "hidden" : "block"}>
          {cart && paymentReady && activeSession ? (
            <div className="bg-neutral-50/70 rounded-xl p-4 border border-neutral-200/60 flex items-center justify-between text-xs">
              <div className="flex items-center gap-3">
                <div className="p-2 rounded-lg bg-white border border-neutral-200/60">
                  {paymentInfoMap[selectedPaymentMethod]?.icon || (
                    <CreditCard />
                  )}
                </div>
                <div>
                  <p className="font-bold text-neutral-900 text-sm" data-testid="payment-method-summary">
                    {paymentInfoMap[activeSession?.provider_id]?.title ||
                      activeSession?.provider_id}
                  </p>
                  <p className="text-neutral-500 mt-0.5" data-testid="payment-details-summary">
                    {isStripeLike(selectedPaymentMethod) && cardBrand
                      ? `Card: ${cardBrand}`
                      : selectedPaymentMethod?.startsWith("pp_system_default")
                      ? "Cash / QR on delivery"
                      : selectedPaymentMethod?.startsWith("pp_esewa")
                      ? "eSewa digital wallet"
                      : selectedPaymentMethod?.startsWith("pp_khalti")
                      ? "Khalti / Mobile banking"
                      : "Verified payment method"}
                  </p>
                </div>
              </div>
            </div>
          ) : paidByGiftcard ? (
            <div className="bg-neutral-50/70 rounded-xl p-4 border border-neutral-200/60 flex items-center gap-3 text-xs">
              <div className="w-8 h-8 rounded-full bg-amber-50 border border-amber-200/60 flex items-center justify-center shrink-0">
                <Gift className="w-4 h-4 text-[#cda434]" />
              </div>
              <div>
                <p className="font-bold text-neutral-900 text-sm">Gift Card</p>
                <p className="text-neutral-500" data-testid="payment-method-summary">
                  Full balance covered by gift card
                </p>
              </div>
            </div>
          ) : (
            <p className="text-xs text-neutral-400 italic">
              Payment options will be available once shipping method is chosen.
            </p>
          )}
        </div>
      </div>
    </section>
  )
}

export default Payment
