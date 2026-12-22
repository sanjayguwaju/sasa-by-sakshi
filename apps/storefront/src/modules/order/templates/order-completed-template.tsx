import { cookies as nextCookies } from "next/headers"
import LocalizedClientLink from "@modules/common/components/localized-client-link"
import CartTotals from "@modules/common/components/cart-totals"
import Help from "@modules/order/components/help"
import Items from "@modules/order/components/items"
import OnboardingCta from "@modules/order/components/onboarding-cta"
import OrderDetails from "@modules/order/components/order-details"
import ShippingDetails from "@modules/order/components/shipping-details"
import PaymentDetails from "@modules/order/components/payment-details"
import { HttpTypes } from "@medusajs/types"
import { BRAND } from "@lib/constants/brand"
import { Truck, Package, Check } from "lucide-react"

type OrderCompletedTemplateProps = {
  order: HttpTypes.StoreOrder
}

export default async function OrderCompletedTemplate({
  order,
}: OrderCompletedTemplateProps) {
  const cookies = await nextCookies()
  const isOnboarding = cookies.get("_medusa_onboarding")?.value === "true"

  const whatsappMessage = encodeURIComponent(
    `Namaste! I have a question regarding my Sasa by Sakshi order #${order.display_id}.`
  )

  return (
    <div className="py-10 sm:py-16 bg-[#faf9f7]/40 min-h-[calc(100vh-64px)]">
      <div className="content-container max-w-5xl mx-auto px-4 sm:px-6">
        {isOnboarding && (
          <div className="mb-8">
            <OnboardingCta orderId={order.id} />
          </div>
        )}

        <div
          className="flex flex-col gap-6"
          data-testid="order-complete-container"
        >
          {/* Atelier Luxury Header Hero */}
          <div className="bg-white border border-gray-200/80 rounded-2xl p-6 sm:p-10 shadow-sm text-center">
            {/* Gold Checkmark Badge */}
            <div className="w-14 h-14 sm:w-16 sm:h-16 mx-auto mb-5 rounded-full bg-[#faf5e8] border border-[#cda434]/40 flex items-center justify-center text-[#cda434] shadow-xs">
              <svg
                className="w-7 h-7 stroke-current"
                fill="none"
                viewBox="0 0 24 24"
                strokeWidth={2}
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M20 6L9 17l-5-5" />
              </svg>
            </div>

            <div className="inline-flex items-center gap-2 mb-3">
              <span className="w-1.5 h-1.5 rounded-full bg-[#cda434]" />
              <span className="text-[10px] sm:text-[11px] font-bold tracking-[0.25em] uppercase text-[#cda434]">
                Order Confirmed · Sasa Atelier
              </span>
            </div>

            <h1
              className="text-2xl sm:text-4xl font-bold uppercase tracking-tight text-gray-950 mb-3"
              style={{ fontFamily: "'Georgia', 'Times New Roman', serif" }}
            >
              Thank you for your order
            </h1>

            <p className="text-xs sm:text-sm text-gray-600 font-light max-w-xl mx-auto leading-relaxed mb-6">
              Your order has been received and our Kathmandu atelier is preparing
              your handcrafted pieces with utmost care. An official receipt has been sent to{" "}
              <span className="font-semibold text-gray-900">{order.email}</span>.
            </p>

            {/* Quick Action CTAs */}
            <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
              <a
                href={`https://wa.me/${BRAND.whatsappNumber.replace(/[^0-9]/g, "")}?text=${whatsappMessage}`}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3 rounded-md bg-[#25D366] text-white text-xs font-semibold uppercase tracking-wider hover:bg-[#20ba59] transition-all shadow-xs"
              >
                <svg
                  className="w-4 h-4 fill-current"
                  viewBox="0 0 24 24"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path d="M17.472 14.382c-.301-.15-1.78-.879-2.056-.98-.275-.1-.475-.15-.675.15-.2.3-.775.98-.95 1.18-.175.2-.35.225-.65.075-.3-.15-1.267-.467-2.414-1.49-1.146-1.023-1.92-2.288-2.146-2.675-.225-.388-.024-.598.126-.747.135-.134.3-.35.45-.525.15-.175.2-.3.3-.5.1-.2.05-.375-.025-.525s-.675-1.625-.925-2.225c-.244-.585-.492-.505-.675-.515-.175-.01-.375-.01-.575-.01s-.525.075-.8.375c-.275.3-1.05 1.025-1.05 2.5s1.075 2.9 1.225 3.1c.15.2 2.115 3.23 5.124 4.53 3.01 1.3 3.01.867 3.56.812.55-.055 1.78-.727 2.03-1.43.25-.703.25-1.305.175-1.43-.075-.125-.275-.2-.575-.35z" />
                  <path d="M12.004 0C5.372 0 0 5.373 0 12c0 2.115.553 4.103 1.523 5.836L.068 23.513l5.883-1.437A11.94 11.94 0 0012.004 24c6.627 0 12-5.373 12-12s-5.373-12-12-12zm0 21.905a9.88 9.88 0 01-5.04-1.385l-.362-.215-3.743.914.996-3.649-.236-.376A9.887 9.887 0 012.096 12c0-5.464 4.44-9.905 9.908-9.905 5.468 0 9.908 4.441 9.908 9.905 0 5.465-4.44 9.905-9.908 9.905z" />
                </svg>
                Chat on WhatsApp with Order #{order.display_id}
              </a>

              <LocalizedClientLink
                href="/store"
                className="w-full sm:w-auto inline-flex items-center justify-center px-6 py-3 rounded-md bg-black text-white text-xs font-semibold uppercase tracking-wider hover:bg-gray-800 transition-all shadow-xs"
              >
                Explore More Collections
              </LocalizedClientLink>
            </div>
          </div>

          {/* Delivery Timeline Notice */}
          <div className="bg-white border border-gray-200/80 rounded-xl p-5 shadow-2xs">
            <div className="flex items-center gap-2 mb-2">
              <span className="w-1.5 h-1.5 rounded-full bg-[#cda434]" />
              <span className="text-[11px] font-bold uppercase tracking-wider text-gray-900">
                Nepal Delivery Expectations
              </span>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs text-gray-600">
              <div className="flex items-start gap-2.5">
                <Truck className="w-4 h-4 text-[#cda434] shrink-0 mt-0.5" strokeWidth={1.75} />
                <div>
                  <strong className="text-gray-900 block font-semibold">
                    Kathmandu Valley (KTM / Lalitpur / Bhaktapur)
                  </strong>
                  <span>Hand delivery within 24–48 hours by our courier team.</span>
                </div>
              </div>
              <div className="flex items-start gap-2.5">
                <Package className="w-4 h-4 text-[#cda434] shrink-0 mt-0.5" strokeWidth={1.75} />
                <div>
                  <strong className="text-gray-900 block font-semibold">
                    Outside Valley Delivery
                  </strong>
                  <span>Dispatched via express courier within 2–4 business days.</span>
                </div>
              </div>
            </div>
          </div>

          {/* Order Details Top Bar */}
          <OrderDetails order={order} showStatus />

          {/* Main 2-Column Section */}
          <div className="grid grid-cols-1 lg:grid-cols-[1fr_360px] gap-8">
            {/* Left Column: Items & Delivery Details */}
            <div className="bg-white border border-gray-200/80 rounded-2xl p-6 sm:p-8 shadow-sm">
              <div className="flex items-center gap-2 mb-2">
                <span className="w-1.5 h-1.5 rounded-full bg-[#cda434]" />
                <h2
                  className="text-lg sm:text-xl font-bold uppercase tracking-wider text-black"
                  style={{ fontFamily: "'Georgia', 'Times New Roman', serif" }}
                >
                  Curated Pieces
                </h2>
              </div>

              <Items order={order} />
              <ShippingDetails order={order} />
              <PaymentDetails order={order} />
            </div>

            {/* Right Column: Order Totals & Atelier Guarantee */}
            <div className="space-y-6">
              <div className="bg-white border border-gray-200/80 rounded-2xl p-6 sm:p-7 shadow-sm">
                <div className="flex items-center gap-2 mb-4 pb-3 border-b border-gray-200/60">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#cda434]" />
                  <h3
                    className="text-base font-bold uppercase tracking-wider text-black"
                    style={{ fontFamily: "'Georgia', 'Times New Roman', serif" }}
                  >
                    Order Summary
                  </h3>
                </div>
                <CartTotals totals={order} />
              </div>

              {/* Sasa Atelier Assurance */}
              <div className="bg-[#faf9f7] border border-[#cda434]/30 rounded-2xl p-6">
                <div className="flex items-center gap-2 mb-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#cda434]" />
                  <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#cda434]">
                    The Sasa Guarantee
                  </span>
                </div>
                <h4
                  className="text-sm font-bold uppercase tracking-wider text-gray-950 mb-2"
                  style={{ fontFamily: "'Georgia', 'Times New Roman', serif" }}
                >
                  Handcrafted Elegance
                </h4>
                <p className="text-xs text-gray-600 leading-relaxed font-light mb-3">
                  Every Sasa by Sakshi garment is inspected by our master tailors for weave perfection, thread tension, and luxury finish prior to dispatch.
                </p>
                <div className="flex items-center gap-3 text-[11px] font-medium text-gray-700">
                  <span className="flex items-center gap-1">
                    <Check className="w-3.5 h-3.5 text-[#cda434]" /> 100% Authentic Fabric
                  </span>
                  <span>·</span>
                  <span className="flex items-center gap-1">
                    <Check className="w-3.5 h-3.5 text-[#cda434]" /> Tailored in Nepal
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* Help & Support */}
          <Help />
        </div>
      </div>
    </div>
  )
}
