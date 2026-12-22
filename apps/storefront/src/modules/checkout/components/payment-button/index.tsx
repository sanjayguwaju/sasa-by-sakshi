"use client"

import { isManual, isStripeLike, isEsewa, isKhalti } from "@lib/constants"
import { initiatePaymentSession, placeOrder } from "@lib/data/cart"
import { HttpTypes } from "@medusajs/types"
import { Button } from "@modules/common/components/ui"
import { useElements, useStripe } from "@stripe/react-stripe-js"
import React, { useState } from "react"
import ErrorMessage from "../error-message"
import { Phone, Banknote } from "lucide-react"

type PaymentButtonProps = {
  cart: HttpTypes.StoreCart
  "data-testid": string
}

const PaymentButton: React.FC<PaymentButtonProps> = ({
  cart,
  "data-testid": dataTestId,
}) => {
  const notReady =
    !cart ||
    !cart.shipping_address ||
    !cart.billing_address ||
    !cart.email ||
    (cart.shipping_methods?.length ?? 0) < 1

  const paymentSession = cart.payment_collection?.payment_sessions?.[0]

  switch (true) {
    case isStripeLike(paymentSession?.provider_id):
      return (
        <StripePaymentButton
          notReady={notReady}
          cart={cart}
          data-testid={dataTestId}
        />
      )
    case isManual(paymentSession?.provider_id):
      return (
        <ManualTestPaymentButton cart={cart} notReady={notReady} data-testid={dataTestId} />
      )
    case isEsewa(paymentSession?.provider_id):
      return (
        <EsewaPaymentButton
          notReady={notReady}
          cart={cart}
          data-testid={dataTestId}
        />
      )
    case isKhalti(paymentSession?.provider_id):
      return (
        <KhaltiPaymentButton
          notReady={notReady}
          cart={cart}
          data-testid={dataTestId}
        />
      )
    default:
      return <Button disabled>Select a payment method</Button>
  }
}

const StripePaymentButton = ({
  cart,
  notReady,
  "data-testid": dataTestId,
}: {
  cart: HttpTypes.StoreCart
  notReady: boolean
  "data-testid"?: string
}) => {
  const [submitting, setSubmitting] = useState(false)
  const [errorMessage, setErrorMessage] = useState<string | null>(null)

  const onPaymentCompleted = async () => {
    await placeOrder()
      .catch((err) => {
        setErrorMessage(err.message)
      })
      .finally(() => {
        setSubmitting(false)
      })
  }

  const stripe = useStripe()
  const elements = useElements()
  const card = elements?.getElement("card")

  const session = cart.payment_collection?.payment_sessions?.find(
    (s) => s.status === "pending"
  )

  const disabled = !stripe || !elements ? true : false

  const handlePayment = async () => {
    setSubmitting(true)

    if (!stripe || !elements || !card || !cart) {
      setSubmitting(false)
      return
    }

    await stripe
      .confirmCardPayment(session?.data.client_secret as string, {
        payment_method: {
          card: card,
          billing_details: {
            name:
              cart.billing_address?.first_name +
              " " +
              cart.billing_address?.last_name,
            address: {
              city: cart.billing_address?.city ?? undefined,
              country: cart.billing_address?.country_code ?? undefined,
              line1: cart.billing_address?.address_1 ?? undefined,
              line2: cart.billing_address?.address_2 ?? undefined,
              postal_code: cart.billing_address?.postal_code ?? undefined,
              state: cart.billing_address?.province ?? undefined,
            },
            email: cart.email,
            phone: cart.billing_address?.phone ?? undefined,
          },
        },
      })
      .then(({ error, paymentIntent }) => {
        if (error) {
          const pi = error.payment_intent

          if (
            (pi && pi.status === "requires_capture") ||
            (pi && pi.status === "succeeded")
          ) {
            onPaymentCompleted()
          }

          setErrorMessage(error.message || null)
          return
        }

        if (
          (paymentIntent && paymentIntent.status === "requires_capture") ||
          paymentIntent.status === "succeeded"
        ) {
          return onPaymentCompleted()
        }

        return
      })
  }

  return (
    <div className="space-y-3">
      <Button
        disabled={disabled || notReady}
        onClick={handlePayment}
        size="large"
        isLoading={submitting}
        className="w-full sm:w-auto min-w-[260px] bg-neutral-950 hover:bg-[#cda434] text-white hover:text-neutral-950 transition-all font-semibold text-xs uppercase tracking-widest py-4 px-8 rounded-xl shadow-sm"
        data-testid={dataTestId}
      >
        Complete Order (Pay with Card)
      </Button>
      <ErrorMessage
        error={errorMessage}
        data-testid="stripe-payment-error-message"
      />
    </div>
  )
}

const ManualTestPaymentButton = ({
  cart,
  notReady,
  "data-testid": dataTestId,
}: {
  cart?: HttpTypes.StoreCart
  notReady: boolean
  "data-testid"?: string
}) => {
  const [submitting, setSubmitting] = useState(false)
  const [errorMessage, setErrorMessage] = useState<string | null>(null)

  const selectedShippingMethod = cart?.shipping_methods?.at(-1)
  const isOutsideValley = selectedShippingMethod?.name?.toLowerCase().includes("outside")

  const onPaymentCompleted = async () => {
    await placeOrder()
      .catch((err) => {
        setErrorMessage(err.message)
      })
      .finally(() => {
        setSubmitting(false)
      })
  }

  const handlePayment = () => {
    setSubmitting(true)

    onPaymentCompleted()
  }

  return (
    <div className="space-y-3">
      {isOutsideValley ? (
        <div className="rounded-xl border border-amber-200 bg-amber-50/80 p-4 text-xs text-amber-950">
          <p className="font-semibold flex items-center gap-1.5 mb-1">
            <Phone className="w-3.5 h-3.5 text-amber-700" /> Outside Valley Phone Verification
          </p>
          <p className="text-neutral-600 leading-relaxed">
            Our team will contact you via phone call or WhatsApp to confirm your sizing and address before handing the package to our courier partner.
          </p>
        </div>
      ) : (
        <div className="rounded-xl border border-neutral-200 bg-neutral-50/80 p-4 text-xs text-neutral-600 flex items-center gap-2.5">
          <Banknote className="w-4 h-4 text-emerald-600 shrink-0" />
          <span>Cash on Delivery: Pay when your order arrives at your doorstep across Nepal.</span>
        </div>
      )}
      <Button
        disabled={notReady}
        isLoading={submitting}
        onClick={handlePayment}
        size="large"
        className="w-full sm:w-auto min-w-[260px] bg-neutral-950 hover:bg-[#cda434] text-white hover:text-neutral-950 transition-all font-semibold text-xs uppercase tracking-widest py-4 px-8 rounded-xl shadow-sm"
        data-testid={dataTestId || "submit-order-button"}
      >
        Place Order (Cash on Delivery)
      </Button>
      <ErrorMessage
        error={errorMessage}
        data-testid="manual-payment-error-message"
      />
    </div>
  )
}

const EsewaPaymentButton = ({
  cart,
  notReady,
  "data-testid": dataTestId,
}: {
  cart: HttpTypes.StoreCart
  notReady: boolean
  "data-testid"?: string
}) => {
  const [submitting, setSubmitting] = useState(false)
  const [errorMessage, setErrorMessage] = useState<string | null>(null)

  const handleEsewaPayment = async () => {
    setSubmitting(true)
    setErrorMessage(null)

    try {
      let session = cart.payment_collection?.payment_sessions?.find(
        (s) => s.provider_id === "pp_esewa_esewa"
      )

      if (!session || !session.data?.signature) {
        const res = await initiatePaymentSession(cart, {
          provider_id: "pp_esewa_esewa",
        })
        session = (res as any)?.payment_collection?.payment_sessions?.find(
          (s: any) => s.provider_id === "pp_esewa_esewa"
        )
      }

      const data = session?.data as Record<string, any>
      if (!data || !data.signature) {
        throw new Error("Could not initialize eSewa payment signature.")
      }

      const formActionUrl =
        data.form_action_url || "https://rc-epay.esewa.com.np/api/epay/main/v2/form"

      // Create hidden form and submit to eSewa
      const form = document.createElement("form")
      form.method = "POST"
      form.action = formActionUrl

      const fields: Record<string, any> = {
        amount: data.amount,
        tax_amount: data.tax_amount ?? 0,
        total_amount: data.total_amount,
        transaction_uuid: data.transaction_uuid,
        product_code: data.product_code,
        product_service_charge: data.product_service_charge ?? 0,
        product_delivery_charge: data.product_delivery_charge ?? 0,
        success_url: data.success_url,
        failure_url: data.failure_url,
        signed_field_names: data.signed_field_names,
        signature: data.signature,
      }

      for (const [key, value] of Object.entries(fields)) {
        const input = document.createElement("input")
        input.type = "hidden"
        input.name = key
        input.value = String(value)
        form.appendChild(input)
      }

      document.body.appendChild(form)
      form.submit()
    } catch (err: any) {
      setErrorMessage(err.message || "Failed to proceed to eSewa.")
      setSubmitting(false)
    }
  }

  return (
    <div className="space-y-3">
      <Button
        disabled={notReady}
        isLoading={submitting}
        onClick={handleEsewaPayment}
        size="large"
        className="w-full sm:w-auto min-w-[260px] bg-[#60BB46] hover:bg-[#529f3c] text-white transition-all font-semibold text-xs uppercase tracking-widest py-4 px-8 rounded-xl shadow-sm"
        data-testid={dataTestId}
      >
        Pay via eSewa Wallet
      </Button>
      <ErrorMessage
        error={errorMessage}
        data-testid="esewa-payment-error-message"
      />
    </div>
  )
}

const KhaltiPaymentButton = ({
  cart,
  notReady,
  "data-testid": dataTestId,
}: {
  cart: HttpTypes.StoreCart
  notReady: boolean
  "data-testid"?: string
}) => {
  const [submitting, setSubmitting] = useState(false)
  const [errorMessage, setErrorMessage] = useState<string | null>(null)

  const handleKhaltiPayment = async () => {
    setSubmitting(true)
    setErrorMessage(null)

    try {
      let session = cart.payment_collection?.payment_sessions?.find(
        (s) => s.provider_id === "pp_khalti_khalti"
      )

      if (!session || !session.data?.payment_url) {
        const res = await initiatePaymentSession(cart, {
          provider_id: "pp_khalti_khalti",
        })
        session = (res as any)?.payment_collection?.payment_sessions?.find(
          (s: any) => s.provider_id === "pp_khalti_khalti"
        )
      }

      const paymentUrl = session?.data?.payment_url as string
      if (!paymentUrl) {
        throw new Error("Could not initialize Khalti checkout session.")
      }

      window.location.href = paymentUrl
    } catch (err: any) {
      setErrorMessage(err.message || "Failed to proceed to Khalti.")
      setSubmitting(false)
    }
  }

  return (
    <div className="space-y-3">
      <Button
        disabled={notReady}
        isLoading={submitting}
        onClick={handleKhaltiPayment}
        size="large"
        className="w-full sm:w-auto min-w-[260px] bg-[#5C2D91] hover:bg-[#4b2476] text-white transition-all font-semibold text-xs uppercase tracking-widest py-4 px-8 rounded-xl shadow-sm"
        data-testid={dataTestId}
      >
        Pay via Khalti / Mobile Banking
      </Button>
      <ErrorMessage
        error={errorMessage}
        data-testid="khalti-payment-error-message"
      />
    </div>
  )
}

export default PaymentButton
