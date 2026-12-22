import LocalizedClientLink from "@modules/common/components/localized-client-link"
import { convertToLocale } from "@lib/util/money"
import { HttpTypes } from "@medusajs/types"

type OverviewProps = {
  customer: HttpTypes.StoreCustomer | null
  orders: HttpTypes.StoreOrder[] | null
}

const Overview = ({ customer, orders }: OverviewProps) => {
  const profileCompletion = getProfileCompletion(customer)
  const savedAddressesCount = customer?.addresses?.length || 0
  const ordersCount = orders?.length || 0

  return (
    <div data-testid="overview-page-wrapper" className="w-full">
      {/* Welcome Banner */}
      <div className="bg-[#faf9f7] border border-gray-200/80 rounded-2xl p-6 sm:p-8 mb-8">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <div className="inline-flex items-center gap-2 mb-2">
              <span className="w-1.5 h-1.5 rounded-full bg-[#cda434]" />
              <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#cda434]">
                Member Lounge
              </span>
            </div>
            <h1
              className="text-2xl sm:text-3xl font-bold uppercase tracking-tight text-gray-950"
              style={{ fontFamily: "'Georgia', 'Times New Roman', serif" }}
              data-testid="welcome-message"
              data-value={customer?.first_name}
            >
              Namaste, {customer?.first_name || "Patron"}
            </h1>
            <p className="text-xs text-gray-500 font-light mt-1">
              Signed in as{" "}
              <span
                className="font-medium text-gray-800"
                data-testid="customer-email"
                data-value={customer?.email}
              >
                {customer?.email}
              </span>
            </p>
          </div>

          <div className="flex items-center gap-2">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white border border-[#cda434]/40 text-[#cda434] text-xs font-semibold uppercase tracking-wider shadow-2xs">
              <span className="w-1.5 h-1.5 rounded-full bg-[#cda434]" />
              Sasa Atelier Member
            </span>
          </div>
        </div>

        {/* 3 Metric Stat Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mt-6 pt-6 border-t border-gray-200/60">
          <div className="bg-white border border-gray-200/80 rounded-xl p-4 shadow-2xs">
            <span className="text-[10px] font-bold uppercase tracking-wider text-gray-400 block mb-1">
              Profile Status
            </span>
            <div className="flex items-baseline gap-2">
              <span
                className="text-2xl font-bold text-gray-900 tracking-tight"
                data-testid="customer-profile-completion"
                data-value={profileCompletion}
              >
                {profileCompletion}%
              </span>
              <span className="text-xs text-gray-500">Completed</span>
            </div>
          </div>

          <div className="bg-white border border-gray-200/80 rounded-xl p-4 shadow-2xs">
            <span className="text-[10px] font-bold uppercase tracking-wider text-gray-400 block mb-1">
              Saved Addresses
            </span>
            <div className="flex items-baseline gap-2">
              <span
                className="text-2xl font-bold text-gray-900 tracking-tight"
                data-testid="addresses-count"
                data-value={savedAddressesCount}
              >
                {savedAddressesCount}
              </span>
              <span className="text-xs text-gray-500">
                {savedAddressesCount === 1 ? "Location" : "Locations"}
              </span>
            </div>
          </div>

          <div className="bg-white border border-gray-200/80 rounded-xl p-4 shadow-2xs">
            <span className="text-[10px] font-bold uppercase tracking-wider text-gray-400 block mb-1">
              Order History
            </span>
            <div className="flex items-baseline gap-2">
              <span className="text-2xl font-bold text-gray-900 tracking-tight">
                {ordersCount}
              </span>
              <span className="text-xs text-gray-500">
                {ordersCount === 1 ? "Order" : "Orders"} placed
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Recent Orders Section */}
      <div className="bg-white border border-gray-200/80 rounded-2xl p-6 sm:p-8 shadow-xs">
        <div className="flex items-center justify-between mb-6 pb-3 border-b border-gray-200/80">
          <div className="flex items-center gap-2">
            <span className="w-1.5 h-1.5 rounded-full bg-[#cda434]" />
            <h2
              className="text-lg font-bold uppercase tracking-wider text-black"
              style={{ fontFamily: "'Georgia', 'Times New Roman', serif" }}
            >
              Recent Orders
            </h2>
          </div>
          {orders && orders.length > 0 && (
            <LocalizedClientLink
              href="/account/orders"
              className="text-xs font-semibold uppercase tracking-wider text-[#cda434] hover:text-[#9e7a1f] transition-colors"
            >
              View All Orders →
            </LocalizedClientLink>
          )}
        </div>

        <ul className="flex flex-col gap-y-3" data-testid="orders-wrapper">
          {orders && orders.length > 0 ? (
            orders.slice(0, 5).map((order) => {
              return (
                <li
                  key={order.id}
                  data-testid="order-wrapper"
                  data-value={order.id}
                >
                  <LocalizedClientLink
                    href={`/account/orders/details/${order.id}`}
                    className="block p-4 sm:p-5 rounded-xl border border-gray-200/80 bg-[#faf9f7]/40 hover:bg-[#faf9f7] hover:border-gray-300 transition-all group shadow-2xs"
                  >
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                      <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 text-xs flex-1">
                        <div>
                          <span className="text-[10px] uppercase font-bold tracking-wider text-gray-400 block mb-0.5">
                            Order Number
                          </span>
                          <span
                            className="font-bold text-gray-900 text-sm group-hover:text-[#cda434] transition-colors"
                            data-testid="order-id"
                            data-value={order.display_id}
                          >
                            #{order.display_id}
                          </span>
                        </div>

                        <div>
                          <span className="text-[10px] uppercase font-bold tracking-wider text-gray-400 block mb-0.5">
                            Date Placed
                          </span>
                          <span
                            className="text-gray-700 font-medium"
                            data-testid="order-created-date"
                          >
                            {new Date(order.created_at).toLocaleDateString("en-US", {
                              month: "short",
                              day: "numeric",
                              year: "numeric",
                            })}
                          </span>
                        </div>

                        <div className="col-span-2 sm:col-span-1">
                          <span className="text-[10px] uppercase font-bold tracking-wider text-gray-400 block mb-0.5">
                            Total Amount
                          </span>
                          <span
                            className="font-bold text-gray-900 text-sm"
                            data-testid="order-amount"
                          >
                            {convertToLocale({
                              amount: order.total,
                              currency_code: order.currency_code,
                            })}
                          </span>
                        </div>
                      </div>

                      <button
                        className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-gray-800 group-hover:text-black self-end sm:self-center"
                        data-testid="open-order-button"
                      >
                        <span>Details</span>
                        <svg
                          className="w-4 h-4 stroke-current transform group-hover:translate-x-0.5 transition-transform"
                          fill="none"
                          viewBox="0 0 24 24"
                          strokeWidth={2}
                        >
                          <path strokeLinecap="round" strokeLinejoin="round" d="M8.25 4.5l7.5 7.5-7.5 7.5" />
                        </svg>
                      </button>
                    </div>
                  </LocalizedClientLink>
                </li>
              )
            })
          ) : (
            <div className="py-12 text-center" data-testid="no-orders-message">
              <p className="text-xs sm:text-sm text-gray-500 font-light mb-4">
                You haven&apos;t placed any orders with us yet.
              </p>
              <LocalizedClientLink
                href="/store"
                className="inline-flex items-center justify-center px-6 py-2.5 rounded-md bg-black text-white text-xs font-semibold uppercase tracking-wider hover:bg-gray-800 transition-all shadow-xs"
              >
                Browse Curated Pieces
              </LocalizedClientLink>
            </div>
          )}
        </ul>
      </div>
    </div>
  )
}

const getProfileCompletion = (customer: HttpTypes.StoreCustomer | null) => {
  let count = 0

  if (!customer) {
    return 0
  }

  if (customer.email) {
    count++
  }

  if (customer.first_name && customer.last_name) {
    count++
  }

  if (customer.phone) {
    count++
  }

  const billingAddress = customer.addresses?.find(
    (addr) => addr.is_default_billing
  )

  if (billingAddress) {
    count++
  }

  return (count / 4) * 100
}

export default Overview
