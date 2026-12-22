"use client"

import { usePathname, useRouter, useSearchParams } from "next/navigation"
import { HttpTypes } from "@medusajs/types"

type CheckoutStepperProps = {
  cart: HttpTypes.StoreCart
}

export default function CheckoutStepper({ cart }: CheckoutStepperProps) {
  const searchParams = useSearchParams()
  const router = useRouter()
  const pathname = usePathname()

  const currentStep = searchParams.get("step") || "address"

  const hasAddress = !!(cart?.shipping_address?.address_1 && cart?.email)
  const hasDelivery = (cart?.shipping_methods?.length ?? 0) > 0

  const steps = [
    {
      id: "address",
      number: 1,
      label: "Information",
      mobileLabel: "Info",
      isCompleted: hasAddress && currentStep !== "address",
      isActive: currentStep === "address",
      isClickable: true,
    },
    {
      id: "delivery",
      number: 2,
      label: "Delivery",
      mobileLabel: "Delivery",
      isCompleted: hasDelivery && currentStep !== "delivery" && currentStep !== "address",
      isActive: currentStep === "delivery",
      isClickable: hasAddress,
    },
    {
      id: "payment",
      number: 3,
      label: "Payment",
      mobileLabel: "Payment",
      isCompleted: currentStep === "review",
      isActive: currentStep === "payment",
      isClickable: hasAddress && hasDelivery,
    },
    {
      id: "review",
      number: 4,
      label: "Review",
      mobileLabel: "Review",
      isCompleted: false,
      isActive: currentStep === "review",
      isClickable: hasAddress && hasDelivery,
    },
  ]

  const handleStepClick = (stepId: string, isClickable: boolean) => {
    if (!isClickable) return
    router.push(`${pathname}?step=${stepId}`, { scroll: false })
  }

  return (
    <nav
      aria-label="Checkout Progress"
      className="w-full mb-8 bg-white border border-neutral-200/80 rounded-2xl p-4 sm:p-5 shadow-xs"
    >
      <ol className="flex items-center justify-between w-full">
        {steps.map((step, index) => {
          const isLast = index === steps.length - 1

          return (
            <li
              key={step.id}
              className={`flex items-center ${
                !isLast ? "flex-1 pr-2 sm:pr-4" : ""
              }`}
            >
              <button
                type="button"
                onClick={() => handleStepClick(step.id, step.isClickable)}
                disabled={!step.isClickable}
                className={`flex items-center gap-2 sm:gap-2.5 text-left transition-all ${
                  step.isClickable
                    ? "cursor-pointer hover:opacity-80"
                    : "cursor-not-allowed opacity-45"
                }`}
              >
                {/* Step Circle / Checkmark */}
                <div
                  className={`w-7 h-7 sm:w-8 sm:h-8 rounded-full flex items-center justify-center text-xs font-bold transition-colors ${
                    step.isActive
                      ? "bg-neutral-950 text-white shadow-sm ring-4 ring-[#cda434]/20"
                      : step.isCompleted
                      ? "bg-[#cda434] text-neutral-950"
                      : "bg-neutral-100 text-neutral-500 border border-neutral-200"
                  }`}
                >
                  {step.isCompleted ? (
                    <svg
                      className="w-3.5 h-3.5 sm:w-4 sm:h-4 stroke-current"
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
                    <span>{step.number}</span>
                  )}
                </div>

                {/* Step Text */}
                <div className="flex flex-col">
                  <span
                    className={`text-[11px] sm:text-xs font-semibold tracking-wide uppercase ${
                      step.isActive
                        ? "text-neutral-950"
                        : step.isCompleted
                        ? "text-neutral-800"
                        : "text-neutral-400"
                    }`}
                  >
                    <span className="hidden sm:inline">{step.label}</span>
                    <span className="sm:hidden">{step.mobileLabel}</span>
                  </span>
                  <span className="text-[10px] text-neutral-400 font-medium hidden md:inline">
                    {step.isActive
                      ? "Current step"
                      : step.isCompleted
                      ? "Completed"
                      : "Upcoming"}
                  </span>
                </div>
              </button>

              {/* Progress Line */}
              {!isLast && (
                <div
                  className={`flex-1 h-[2px] mx-2 sm:mx-3 transition-colors ${
                    step.isCompleted ? "bg-[#cda434]" : "bg-neutral-200"
                  }`}
                />
              )}
            </li>
          )
        })}
      </ol>
    </nav>
  )
}
