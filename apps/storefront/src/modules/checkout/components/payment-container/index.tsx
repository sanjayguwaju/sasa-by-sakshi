import { Radio as RadioGroupOption } from "@headlessui/react"
import { Text, clx } from "@modules/common/components/ui"
import React, { useContext, useMemo, type JSX } from "react"

import Radio from "@modules/common/components/radio"

import { isManual } from "@lib/constants"
import SkeletonCardDetails from "@modules/skeletons/components/skeleton-card-details"
import { CardElement } from "@stripe/react-stripe-js"
import { StripeCardElementOptions } from "@stripe/stripe-js"
import PaymentTest from "../payment-test"
import { StripeContext } from "../payment-wrapper/stripe-wrapper"

type PaymentContainerProps = {
  paymentProviderId: string
  selectedPaymentOptionId: string | null
  disabled?: boolean
  paymentInfoMap: Record<string, { title: string; icon: JSX.Element }>
  children?: React.ReactNode
}

const getPaymentSubtitle = (providerId: string) => {
  if (providerId.startsWith("pp_system_default")) {
    return "Pay with cash or Fonepay QR upon doorstep delivery across Nepal"
  }
  if (providerId.startsWith("pp_esewa")) {
    return "Pay instantly via your eSewa digital wallet balance"
  }
  if (providerId.startsWith("pp_khalti")) {
    return "Pay via Khalti wallet, connectIPS, or Nepal Mobile Banking apps"
  }
  if (providerId.startsWith("pp_stripe") || providerId.startsWith("pp_medusa")) {
    return "Secure international & domestic Visa, Mastercard, or Amex"
  }
  return "Secure checkout payment option"
}

const getPaymentBadge = (providerId: string) => {
  if (providerId.startsWith("pp_system_default")) {
    return (
      <span className="text-[10px] uppercase font-bold tracking-wider px-2 py-0.5 rounded-full bg-emerald-100 text-emerald-800">
        Popular in Nepal
      </span>
    )
  }
  if (providerId.startsWith("pp_esewa")) {
    return (
      <span className="text-[10px] uppercase font-bold tracking-wider px-2 py-0.5 rounded-full bg-[#60BB46]/10 text-[#428230]">
        Instant Wallet
      </span>
    )
  }
  if (providerId.startsWith("pp_khalti")) {
    return (
      <span className="text-[10px] uppercase font-bold tracking-wider px-2 py-0.5 rounded-full bg-[#5C2D91]/10 text-[#5C2D91]">
        Bank / Wallet
      </span>
    )
  }
  return null
}

const PaymentContainer: React.FC<PaymentContainerProps> = ({
  paymentProviderId,
  selectedPaymentOptionId,
  paymentInfoMap,
  disabled = false,
  children,
}) => {
  const isDevelopment = process.env.NODE_ENV === "development"
  const isSelected = selectedPaymentOptionId === paymentProviderId

  return (
    <RadioGroupOption
      key={paymentProviderId}
      value={paymentProviderId}
      disabled={disabled}
      className={clx(
        "flex flex-col gap-y-2 cursor-pointer p-4 sm:p-5 border rounded-xl mb-3 transition-all",
        isSelected
          ? "border-neutral-950 bg-neutral-50/70 ring-1 ring-neutral-950 shadow-xs"
          : "border-neutral-200 hover:border-neutral-300 bg-white",
        disabled && "opacity-50 cursor-not-allowed"
      )}
    >
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-x-3.5">
          <Radio checked={isSelected} />
          <div className="flex flex-col">
            <div className="flex items-center gap-2">
              <span className="font-semibold text-neutral-900 text-sm">
                {paymentInfoMap[paymentProviderId]?.title || paymentProviderId}
              </span>
              {getPaymentBadge(paymentProviderId)}
              {isManual(paymentProviderId) && isDevelopment && (
                <PaymentTest className="hidden small:block" />
              )}
            </div>
            <span className="text-xs text-neutral-500 mt-0.5">
              {getPaymentSubtitle(paymentProviderId)}
            </span>
          </div>
        </div>
        <div className="justify-self-end flex items-center pl-3">
          {paymentInfoMap[paymentProviderId]?.icon}
        </div>
      </div>
      {isManual(paymentProviderId) && isDevelopment && (
        <PaymentTest className="small:hidden text-[10px] mt-1" />
      )}
      {children}
    </RadioGroupOption>
  )
}

export default PaymentContainer

export const StripeCardContainer = ({
  paymentProviderId,
  selectedPaymentOptionId,
  paymentInfoMap,
  disabled = false,
  setCardBrand,
  setError,
  setCardComplete,
}: Omit<PaymentContainerProps, "children"> & {
  setCardBrand: (brand: string) => void
  setError: (error: string | null) => void
  setCardComplete: (complete: boolean) => void
}) => {
  const stripeReady = useContext(StripeContext)

  const useOptions: StripeCardElementOptions = useMemo(() => {
    return {
      style: {
        base: {
          fontFamily: "Inter, sans-serif",
          color: "#424270",
          "::placeholder": {
            color: "rgb(107 114 128)",
          },
        },
      },
      classes: {
        base: "pt-3 pb-1 block w-full h-11 px-4 mt-0 bg-ui-bg-field border rounded-md appearance-none focus:outline-none focus:ring-0 focus:shadow-borders-interactive-with-active border-ui-border-base hover:bg-ui-bg-field-hover transition-all duration-300 ease-in-out",
      },
    }
  }, [])

  return (
    <PaymentContainer
      paymentProviderId={paymentProviderId}
      selectedPaymentOptionId={selectedPaymentOptionId}
      paymentInfoMap={paymentInfoMap}
      disabled={disabled}
    >
      {selectedPaymentOptionId === paymentProviderId &&
        (stripeReady ? (
          <div className="my-4 transition-all duration-150 ease-in-out">
            <Text className="txt-medium-plus text-ui-fg-base mb-1">
              Enter your card details:
            </Text>
            <CardElement
              options={useOptions as StripeCardElementOptions}
              onChange={(e) => {
                setCardBrand(
                  e.brand && e.brand.charAt(0).toUpperCase() + e.brand.slice(1)
                )
                setError(e.error?.message || null)
                setCardComplete(e.complete)
              }}
            />
          </div>
        ) : (
          <SkeletonCardDetails />
        ))}
    </PaymentContainer>
  )
}
