"use client"
import { setAddresses } from "@lib/data/cart"
import useToggleState from "@lib/hooks/use-toggle-state"
import compareAddresses from "@lib/util/compare-addresses"
import { CheckCircleSolid } from "@medusajs/icons"
import { HttpTypes } from "@medusajs/types"
import Divider from "@modules/common/components/divider"
import { Heading, Text } from "@modules/common/components/ui"
import Spinner from "@modules/common/icons/spinner"
import { usePathname, useRouter, useSearchParams } from "next/navigation"
import { useActionState } from "react"
import BillingAddress from "../billing_address"
import ErrorMessage from "../error-message"
import ShippingAddress from "../shipping-address"
import { SubmitButton } from "../submit-button"
import { MapPin, Phone, Receipt } from "lucide-react"

const Addresses = ({
  cart,
  customer,
}: {
  cart: HttpTypes.StoreCart | null
  customer: HttpTypes.StoreCustomer | null
}) => {
  const searchParams = useSearchParams()
  const router = useRouter()
  const pathname = usePathname()

  const step = searchParams.get("step")
  const isOpen = !step || step === "address"

  const { state: sameAsBilling, toggle: toggleSameAsBilling } = useToggleState(
    cart?.shipping_address && cart?.billing_address
      ? compareAddresses(cart?.shipping_address, cart?.billing_address)
      : true
  )

  const handleEdit = () => {
    router.push(pathname + "?step=address")
  }

  const [message, formAction] = useActionState(setAddresses, null)

  return (
    <section
      className={`rounded-2xl border transition-all duration-200 ${
        isOpen
          ? "border-neutral-900/90 bg-white shadow-sm ring-1 ring-neutral-950/5"
          : "border-neutral-200/80 bg-white"
      } p-6 sm:p-8`}
    >
      {/* Header */}
      <div className="flex flex-row items-center justify-between">
        <div className="flex items-center gap-3">
          <div
            className={`w-7 h-7 rounded-full flex items-center justify-center text-xs font-bold ${
              !isOpen && cart?.shipping_address
                ? "bg-[#cda434] text-neutral-950"
                : isOpen
                ? "bg-neutral-950 text-white"
                : "bg-neutral-100 text-neutral-500"
            }`}
          >
            {!isOpen && cart?.shipping_address ? (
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
              "1"
            )}
          </div>
          <div>
            <h2 className="text-base sm:text-lg font-bold text-neutral-950 tracking-tight">
              Contact & Shipping Address
            </h2>
            <p className="text-xs text-neutral-500">
              {isOpen
                ? "Provide your details for delivery in Nepal"
                : "Recipient and delivery destination"}
            </p>
          </div>
        </div>

        {!isOpen && cart?.shipping_address && (
          <button
            onClick={handleEdit}
            className="px-3.5 py-1.5 text-xs font-semibold rounded-full border border-neutral-300 text-neutral-700 hover:border-black hover:bg-neutral-950 hover:text-white transition-all shadow-2xs"
            data-testid="edit-address-button"
          >
            Edit
          </button>
        )}
      </div>

      {isOpen ? (
        <form action={formAction} className="mt-6 pt-6 border-t border-neutral-100">
          <div>
            <ShippingAddress
              customer={customer}
              checked={sameAsBilling}
              onChange={toggleSameAsBilling}
              cart={cart}
            />

            {!sameAsBilling && (
              <div className="mt-8 pt-6 border-t border-neutral-200/80">
                <h3 className="text-sm font-bold uppercase tracking-wider text-neutral-900 mb-4">
                  Billing Address
                </h3>
                <BillingAddress cart={cart} />
              </div>
            )}

            <div className="mt-8 pt-4 border-t border-neutral-100">
              <SubmitButton
                size="large"
                className="w-full sm:w-auto min-w-[220px] bg-neutral-950 hover:bg-[#cda434] text-white hover:text-neutral-950 transition-all font-semibold text-xs uppercase tracking-widest py-3.5 px-8 rounded-xl shadow-sm"
                data-testid="submit-address-button"
              >
                Continue to Delivery →
              </SubmitButton>
            </div>

            <ErrorMessage error={message} data-testid="address-error-message" />
          </div>
        </form>
      ) : (
        <div className="mt-6 pt-6 border-t border-neutral-100">
          {cart && cart.shipping_address ? (
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-xs leading-relaxed">
              {/* Shipping Address */}
              <div
                className="flex flex-col bg-neutral-50/70 rounded-xl p-4 border border-neutral-200/60"
                data-testid="shipping-address-summary"
              >
                <div className="flex items-center gap-1.5 font-bold uppercase tracking-wider text-[11px] text-neutral-900 mb-2">
                  <MapPin className="w-3.5 h-3.5 text-[#cda434]" />
                  <span>Deliver To</span>
                </div>
                <p className="font-semibold text-neutral-900 text-sm">
                  {cart.shipping_address.first_name} {cart.shipping_address.last_name}
                </p>
                <p className="text-neutral-600 mt-0.5">
                  {cart.shipping_address.address_1}
                  {cart.shipping_address.address_2 && `, ${cart.shipping_address.address_2}`}
                </p>
                <p className="text-neutral-600">
                  {cart.shipping_address.city}
                  {cart.shipping_address.province && `, ${cart.shipping_address.province}`}
                  {cart.shipping_address.postal_code && ` - ${cart.shipping_address.postal_code}`}
                </p>
                <p className="text-neutral-500 font-medium uppercase mt-1 text-[11px]">
                  {cart.shipping_address.country_code?.toUpperCase()}
                </p>
              </div>

              {/* Contact Information */}
              <div
                className="flex flex-col bg-neutral-50/70 rounded-xl p-4 border border-neutral-200/60"
                data-testid="shipping-contact-summary"
              >
                <div className="flex items-center gap-1.5 font-bold uppercase tracking-wider text-[11px] text-neutral-900 mb-2">
                  <Phone className="w-3.5 h-3.5 text-[#cda434]" />
                  <span>Contact Info</span>
                </div>
                <p className="font-semibold text-neutral-900 text-sm">
                  {cart.shipping_address.phone || "No phone provided"}
                </p>
                <p className="text-neutral-600 truncate mt-0.5" title={cart.email || ""}>
                  {cart.email}
                </p>
                <span className="inline-flex items-center gap-1 text-[10px] text-emerald-700 bg-emerald-50 border border-emerald-200/60 rounded px-1.5 py-0.5 mt-2 w-fit">
                  SMS / WhatsApp tracking
                </span>
              </div>

              {/* Billing Address */}
              <div
                className="flex flex-col bg-neutral-50/70 rounded-xl p-4 border border-neutral-200/60"
                data-testid="billing-address-summary"
              >
                <div className="flex items-center gap-1.5 font-bold uppercase tracking-wider text-[11px] text-neutral-900 mb-2">
                  <Receipt className="w-3.5 h-3.5 text-[#cda434]" />
                  <span>Billing Info</span>
                </div>
                {sameAsBilling ? (
                  <p className="text-neutral-600 italic">
                    Same as delivery address
                  </p>
                ) : (
                  <>
                    <p className="font-semibold text-neutral-900">
                      {cart.billing_address?.first_name} {cart.billing_address?.last_name}
                    </p>
                    <p className="text-neutral-600">
                      {cart.billing_address?.address_1}
                    </p>
                    <p className="text-neutral-600">
                      {cart.billing_address?.city}, {cart.billing_address?.country_code?.toUpperCase()}
                    </p>
                  </>
                )}
              </div>
            </div>
          ) : (
            <div className="flex justify-center py-4">
              <Spinner />
            </div>
          )}
        </div>
      )}
    </section>
  )
}

export default Addresses
