"use client"
import { Radio, RadioGroup } from "@headlessui/react"
import { setShippingMethod } from "@lib/data/cart"
import { calculatePriceForShippingOption } from "@lib/data/fulfillment"
import { convertToLocale } from "@lib/util/money"
import { CheckCircleSolid, Loader } from "@medusajs/icons"
import { HttpTypes } from "@medusajs/types"
import ErrorMessage from "@modules/checkout/components/error-message"
import Divider from "@modules/common/components/divider"
import MedusaRadio from "@modules/common/components/radio"
import { Button, clx, Heading, Text } from "@modules/common/components/ui"
import { usePathname, useRouter, useSearchParams } from "next/navigation"
import { useEffect, useState } from "react"
import { Phone, Truck } from "lucide-react"

const PICKUP_OPTION_ON = "__PICKUP_ON"
const PICKUP_OPTION_OFF = "__PICKUP_OFF"

type ShippingProps = {
  cart: HttpTypes.StoreCart
  availableShippingMethods: HttpTypes.StoreCartShippingOption[] | null
}

function formatAddress(address: HttpTypes.StoreCartAddress) {
  if (!address) {
    return ""
  }

  let ret = ""

  if (address.address_1) {
    ret += ` ${address.address_1}`
  }

  if (address.address_2) {
    ret += `, ${address.address_2}`
  }

  if (address.postal_code) {
    ret += `, ${address.postal_code} ${address.city}`
  }

  if (address.country_code) {
    ret += `, ${address.country_code.toUpperCase()}`
  }

  return ret
}

const Shipping: React.FC<ShippingProps> = ({
  cart,
  availableShippingMethods,
}) => {
  const [isLoading, setIsLoading] = useState(false)
  const [isLoadingPrices, setIsLoadingPrices] = useState(true)

  const [showPickupOptions, setShowPickupOptions] =
    useState<string>(PICKUP_OPTION_OFF)
  const [calculatedPricesMap, setCalculatedPricesMap] = useState<
    Record<string, number>
  >({})
  const [error, setError] = useState<string | null>(null)
  const [shippingMethodId, setShippingMethodId] = useState<string | null>(
    cart.shipping_methods?.at(-1)?.shipping_option_id || null
  )

  const searchParams = useSearchParams()
  const router = useRouter()
  const pathname = usePathname()

  const isOpen = searchParams.get("step") === "delivery"

  const _shippingMethods = availableShippingMethods?.filter(
    (sm) => (sm as unknown as { service_zone?: { fulfillment_set?: { type?: string; location?: { address: HttpTypes.StoreCartAddress } } } }).service_zone?.fulfillment_set?.type !== "pickup"
  )

  const _pickupMethods = availableShippingMethods?.filter(
    (sm) => (sm as unknown as { service_zone?: { fulfillment_set?: { type?: string; location?: { address: HttpTypes.StoreCartAddress } } } }).service_zone?.fulfillment_set?.type === "pickup"
  )

  const hasPickupOptions = !!_pickupMethods?.length

  useEffect(() => {
    setIsLoadingPrices(true)

    if (_shippingMethods?.length) {
      const promises = _shippingMethods
        .filter((sm) => sm.price_type === "calculated")
        .map((sm) => calculatePriceForShippingOption(sm.id, cart.id))

      if (promises.length) {
        Promise.allSettled(promises).then((res) => {
          const pricesMap: Record<string, number> = {}
          res
            .filter((r) => r.status === "fulfilled")
            .forEach((p) => {
              if (p.value?.id) {
                pricesMap[p.value.id] = p.value.amount ?? 0
              }
            })

          setCalculatedPricesMap(pricesMap)
          setIsLoadingPrices(false)
        })
      }
    }

    if (_pickupMethods?.find((m) => m.id === shippingMethodId)) {
      setShowPickupOptions(PICKUP_OPTION_ON)
    }
  }, [availableShippingMethods])

  const handleEdit = () => {
    router.push(pathname + "?step=delivery", { scroll: false })
  }

  const handleSubmit = () => {
    router.push(pathname + "?step=payment", { scroll: false })
  }

  const handleSetShippingMethod = async (
    id: string,
    variant: "shipping" | "pickup"
  ) => {
    setError(null)

    if (variant === "pickup") {
      setShowPickupOptions(PICKUP_OPTION_ON)
    } else {
      setShowPickupOptions(PICKUP_OPTION_OFF)
    }

    let currentId: string | null = null
    setIsLoading(true)
    setShippingMethodId((prev) => {
      currentId = prev
      return id
    })

    await setShippingMethod({ cartId: cart.id, shippingMethodId: id })
      .catch((err) => {
        setShippingMethodId(currentId)

        setError(err.message)
      })
      .finally(() => {
        setIsLoading(false)
      })
  }

  useEffect(() => {
    setError(null)
  }, [isOpen])

  const hasAddress = !!(cart?.shipping_address?.address_1 && cart?.email)

  return (
    <section
      className={`rounded-2xl border transition-all duration-200 ${
        isOpen
          ? "border-neutral-900/90 bg-white shadow-sm ring-1 ring-neutral-950/5"
          : !hasAddress
          ? "border-neutral-200/60 bg-neutral-50/50 opacity-60 pointer-events-none"
          : "border-neutral-200/80 bg-white"
      } p-6 sm:p-8`}
    >
      {/* Header */}
      <div className="flex flex-row items-center justify-between">
        <div className="flex items-center gap-3">
          <div
            className={`w-7 h-7 rounded-full flex items-center justify-center text-xs font-bold ${
              !isOpen && (cart.shipping_methods?.length ?? 0) > 0
                ? "bg-[#cda434] text-neutral-950"
                : isOpen
                ? "bg-neutral-950 text-white"
                : "bg-neutral-100 text-neutral-500"
            }`}
          >
            {!isOpen && (cart.shipping_methods?.length ?? 0) > 0 ? (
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
              "2"
            )}
          </div>
          <div>
            <h2 className="text-base sm:text-lg font-bold text-neutral-950 tracking-tight">
              Delivery Method
            </h2>
            <p className="text-xs text-neutral-500">
              {isOpen
                ? "Select your preferred delivery speed and courier"
                : "Doorstep delivery across Nepal"}
            </p>
          </div>
        </div>

        {!isOpen &&
          cart?.shipping_address &&
          cart?.email &&
          (cart.shipping_methods?.length ?? 0) > 0 && (
            <button
              onClick={handleEdit}
              className="px-3.5 py-1.5 text-xs font-semibold rounded-full border border-neutral-300 text-neutral-700 hover:border-black hover:bg-neutral-950 hover:text-white transition-all shadow-2xs"
              data-testid="edit-delivery-button"
            >
              Edit
            </button>
          )}
      </div>

      {isOpen ? (
        <div className="mt-6 pt-6 border-t border-neutral-100">
          <div data-testid="delivery-options-container" className="space-y-3">
            {hasPickupOptions && (
              <RadioGroup
                value={showPickupOptions}
                onChange={(_value) => {
                  const id = _pickupMethods?.find(
                    (option) => !option.insufficient_inventory
                  )?.id

                  if (id) {
                    handleSetShippingMethod(id, "pickup")
                  }
                }}
              >
                <Radio
                  value={PICKUP_OPTION_ON}
                  data-testid="delivery-option-radio"
                  className={clx(
                    "flex items-center justify-between p-4 sm:p-5 border rounded-xl cursor-pointer transition-all mb-3",
                    showPickupOptions === PICKUP_OPTION_ON
                      ? "border-neutral-950 bg-neutral-50/60 ring-1 ring-neutral-950"
                      : "border-neutral-200 hover:border-neutral-300 bg-white"
                  )}
                >
                  <div className="flex items-center gap-x-3.5">
                    <MedusaRadio
                      checked={showPickupOptions === PICKUP_OPTION_ON}
                    />
                    <div className="flex flex-col">
                      <span className="font-semibold text-neutral-900 text-sm">
                        Store Pick Up (Kathmandu)
                      </span>
                      <span className="text-xs text-neutral-500">
                        Collect from our boutique atelier
                      </span>
                    </div>
                  </div>
                  <span className="text-xs font-bold text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded">
                    FREE
                  </span>
                </Radio>
              </RadioGroup>
            )}

            <RadioGroup
              value={shippingMethodId}
              onChange={(v) => {
                if (v) {
                  return handleSetShippingMethod(v, "shipping")
                }
              }}
              className="space-y-3"
            >
              {_shippingMethods?.map((option) => {
                const isDisabled =
                  option.price_type === "calculated" &&
                  !isLoadingPrices &&
                  typeof calculatedPricesMap[option.id] !== "number"

                const isSelected = option.id === shippingMethodId
                const isOutsideValley = option.name
                  ?.toLowerCase()
                  .includes("outside")

                return (
                  <Radio
                    key={option.id}
                    value={option.id}
                    data-testid="delivery-option-radio"
                    disabled={isDisabled}
                    className={clx(
                      "flex items-center justify-between p-4 sm:p-5 border rounded-xl cursor-pointer transition-all",
                      isSelected
                        ? "border-neutral-950 bg-neutral-50/70 ring-1 ring-neutral-950 shadow-xs"
                        : "border-neutral-200 hover:border-neutral-300 bg-white",
                      isDisabled && "cursor-not-allowed opacity-50"
                    )}
                  >
                    <div className="flex items-center gap-x-3.5">
                      <MedusaRadio checked={isSelected} />
                      <div className="flex flex-col">
                        <div className="flex items-center gap-2">
                          <span className="font-semibold text-neutral-900 text-sm">
                            {option.name}
                          </span>
                          <span className="text-[10px] uppercase font-bold tracking-wider px-2 py-0.5 rounded-full bg-neutral-100 text-neutral-600">
                            {isOutsideValley ? "2–4 Days" : "24–48 Hours"}
                          </span>
                        </div>
                        <span className="text-xs text-neutral-500 mt-0.5">
                          {isOutsideValley
                            ? "Air / Surface courier across 77 districts with phone confirmation"
                            : "Standard doorstep delivery in Kathmandu, Lalitpur & Bhaktapur"}
                        </span>
                      </div>
                    </div>

                    <div className="text-right pl-3">
                      {option.price_type === "flat" ? (
                        option.amount === 0 ? (
                          <span className="text-xs font-bold text-emerald-700 bg-emerald-50 px-2.5 py-1 rounded-full border border-emerald-200">
                            FREE
                          </span>
                        ) : (
                          <span className="font-bold text-sm text-neutral-950">
                            {convertToLocale({
                              amount: option.amount!,
                              currency_code: cart?.currency_code,
                            })}
                          </span>
                        )
                      ) : calculatedPricesMap[option.id] !== undefined ? (
                        <span className="font-bold text-sm text-neutral-950">
                          {convertToLocale({
                            amount: calculatedPricesMap[option.id],
                            currency_code: cart?.currency_code,
                          })}
                        </span>
                      ) : isLoadingPrices ? (
                        <Loader className="animate-spin text-neutral-400" />
                      ) : (
                        "-"
                      )}
                    </div>
                  </Radio>
                )
              })}
            </RadioGroup>
          </div>

          {/* Courier Verification & Fast Dispatch Banner */}
          {shippingMethodId && (() => {
            const selectedMethod =
              availableShippingMethods?.find((sm) => sm.id === shippingMethodId) ||
              cart.shipping_methods?.find((sm) => sm.shipping_option_id === shippingMethodId)
            const isOutsideValley = selectedMethod?.name?.toLowerCase().includes("outside")

            return (
              <div
                className={clx(
                  "mt-5 p-4 rounded-xl border text-xs transition-all",
                  isOutsideValley
                    ? "bg-amber-50/70 border-amber-200/80 text-amber-950"
                    : "bg-emerald-50/70 border-emerald-200/80 text-emerald-950"
                )}
              >
                <div className="flex items-start gap-3">
                  <span className="shrink-0 mt-0.5">
                    {isOutsideValley ? (
                      <Phone className="w-5 h-5 text-amber-700" />
                    ) : (
                      <Truck className="w-5 h-5 text-emerald-700" />
                    )}
                  </span>
                  <div className="space-y-1">
                    <p className="font-semibold uppercase tracking-wider text-[11px]">
                      {isOutsideValley
                        ? "Outside Valley Courier Verification"
                        : "Kathmandu Valley Priority Dispatch"}
                    </p>
                    <p className="leading-relaxed opacity-90">
                      {isOutsideValley
                        ? "To ensure smooth parcel arrival and prevent courier return delays, our team will phone or WhatsApp you to confirm sizing and address before handover."
                        : "Doorstep delivery within 24–48 hours across Kathmandu, Lalitpur, and Bhaktapur with live call updates."}
                    </p>
                  </div>
                </div>
              </div>
            )
          })()}

          <div className="mt-8 pt-4 border-t border-neutral-100">
            <ErrorMessage
              error={error}
              data-testid="delivery-option-error-message"
            />
            <Button
              size="large"
              className="w-full sm:w-auto min-w-[220px] bg-neutral-950 hover:bg-[#cda434] text-white hover:text-neutral-950 transition-all font-semibold text-xs uppercase tracking-widest py-3.5 px-8 rounded-xl shadow-sm"
              onClick={handleSubmit}
              isLoading={isLoading}
              disabled={!cart.shipping_methods?.[0]}
              data-testid="submit-delivery-option-button"
            >
              Continue to Payment →
            </Button>
          </div>
        </div>
      ) : (
        <div className="mt-6 pt-6 border-t border-neutral-100">
          {cart && (cart.shipping_methods?.length ?? 0) > 0 ? (
            <div className="bg-neutral-50/70 rounded-xl p-4 border border-neutral-200/60 flex items-center justify-between text-xs">
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-full bg-amber-50 border border-amber-200/60 flex items-center justify-center shrink-0">
                  <Truck className="w-4 h-4 text-[#cda434]" />
                </div>
                <div>
                  <p className="font-bold text-neutral-900 text-sm">
                    {cart.shipping_methods!.at(-1)!.name}
                  </p>
                  <p className="text-neutral-500 mt-0.5">
                    Doorstep courier delivery
                  </p>
                </div>
              </div>
              <span className="font-bold text-sm text-neutral-950">
                {cart.shipping_methods!.at(-1)!.amount === 0 ? (
                  <span className="text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded border border-emerald-200">
                    FREE
                  </span>
                ) : (
                  convertToLocale({
                    amount: cart.shipping_methods!.at(-1)!.amount!,
                    currency_code: cart?.currency_code,
                  })
                )}
              </span>
            </div>
          ) : (
            <p className="text-xs text-neutral-400 italic">
              Delivery options will be configured after entering shipping address.
            </p>
          )}
        </div>
      )}
    </section>
  )
}

export default Shipping
