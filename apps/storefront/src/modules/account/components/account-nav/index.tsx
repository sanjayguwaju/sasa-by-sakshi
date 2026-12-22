"use client"

import { ArrowRightOnRectangle } from "@medusajs/icons"
import { clx } from "@modules/common/components/ui"
import { useParams, usePathname } from "next/navigation"

import { signout } from "@lib/data/customer"
import { HttpTypes } from "@medusajs/types"
import LocalizedClientLink from "@modules/common/components/localized-client-link"
import ChevronDown from "@modules/common/icons/chevron-down"
import MapPin from "@modules/common/icons/map-pin"
import Package from "@modules/common/icons/package"
import User from "@modules/common/icons/user"

const AccountNav = ({
  customer,
}: {
  customer: HttpTypes.StoreCustomer | null
}) => {
  const route = usePathname()
  const { countryCode } = useParams() as { countryCode: string }

  const handleLogout = async () => {
    await signout(countryCode)
  }

  return (
    <div>
      {/* Mobile Navigation */}
      <div className="small:hidden" data-testid="mobile-account-nav">
        {route !== `/${countryCode}/account` ? (
          <LocalizedClientLink
            href="/account"
            className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-gray-700 py-3 mb-4 px-4 bg-[#faf9f7] rounded-xl border border-gray-200/80"
            data-testid="account-main-link"
          >
            <ChevronDown className="transform rotate-90 w-4 h-4" />
            <span>Back to Account Overview</span>
          </LocalizedClientLink>
        ) : (
          <div className="bg-[#faf9f7] border border-gray-200/80 rounded-2xl p-6 mb-6">
            <div className="text-lg font-bold text-gray-900 mb-1" style={{ fontFamily: "'Georgia', 'Times New Roman', serif" }}>
              Namaste, {customer?.first_name}
            </div>
            <p className="text-xs text-gray-500 font-light mb-4">
              Manage your personal preferences, orders, and delivery addresses.
            </p>
            <div className="divide-y divide-gray-200/60 text-xs">
              <LocalizedClientLink
                href="/account/profile"
                className="flex items-center justify-between py-3.5 hover:text-[#cda434] transition-colors"
                data-testid="profile-link"
              >
                <div className="flex items-center gap-2.5">
                  <User size={18} />
                  <span className="font-medium">Profile & Security</span>
                </div>
                <ChevronDown className="transform -rotate-90 w-4 h-4 text-gray-400" />
              </LocalizedClientLink>

              <LocalizedClientLink
                href="/account/addresses"
                className="flex items-center justify-between py-3.5 hover:text-[#cda434] transition-colors"
                data-testid="addresses-link"
              >
                <div className="flex items-center gap-2.5">
                  <MapPin size={18} />
                  <span className="font-medium">Delivery Addresses</span>
                </div>
                <ChevronDown className="transform -rotate-90 w-4 h-4 text-gray-400" />
              </LocalizedClientLink>

              <LocalizedClientLink
                href="/account/orders"
                className="flex items-center justify-between py-3.5 hover:text-[#cda434] transition-colors"
                data-testid="orders-link"
              >
                <div className="flex items-center gap-2.5">
                  <Package size={18} />
                  <span className="font-medium">Orders & Tracking</span>
                </div>
                <ChevronDown className="transform -rotate-90 w-4 h-4 text-gray-400" />
              </LocalizedClientLink>

              <button
                type="button"
                className="flex items-center justify-between py-3.5 w-full text-left text-rose-700 hover:text-rose-900 transition-colors"
                onClick={handleLogout}
                data-testid="logout-button"
              >
                <div className="flex items-center gap-2.5">
                  <ArrowRightOnRectangle className="w-4 h-4" />
                  <span className="font-medium">Log Out</span>
                </div>
              </button>
            </div>
          </div>
        )}
      </div>

      {/* Desktop Sidebar Navigation */}
      <div className="hidden small:block" data-testid="account-nav">
        <div className="bg-[#faf9f7] border border-gray-200/80 rounded-2xl p-5 shadow-2xs">
          <div className="pb-3 mb-2 border-b border-gray-200/60 flex items-center gap-2">
            <span className="w-1.5 h-1.5 rounded-full bg-[#cda434]" />
            <h3
              className="text-xs font-bold uppercase tracking-[0.2em] text-gray-900"
              style={{ fontFamily: "'Georgia', 'Times New Roman', serif" }}
            >
              Account Portal
            </h3>
          </div>

          <ul className="flex flex-col gap-y-1 text-xs">
            <li>
              <AccountNavLink
                href="/account"
                route={route!}
                data-testid="overview-link"
              >
                <span className="flex items-center gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-current opacity-60" />
                  Overview
                </span>
              </AccountNavLink>
            </li>
            <li>
              <AccountNavLink
                href="/account/profile"
                route={route!}
                data-testid="profile-link"
              >
                <span className="flex items-center gap-2">
                  <User size={16} />
                  Profile Details
                </span>
              </AccountNavLink>
            </li>
            <li>
              <AccountNavLink
                href="/account/addresses"
                route={route!}
                data-testid="addresses-link"
              >
                <span className="flex items-center gap-2">
                  <MapPin size={16} />
                  Addresses
                </span>
              </AccountNavLink>
            </li>
            <li>
              <AccountNavLink
                href="/account/orders"
                route={route!}
                data-testid="orders-link"
              >
                <span className="flex items-center gap-2">
                  <Package size={16} />
                  Order History
                </span>
              </AccountNavLink>
            </li>
            <li className="pt-3 mt-2 border-t border-gray-200/60">
              <button
                type="button"
                onClick={handleLogout}
                data-testid="logout-button"
                className="w-full text-left px-3 py-2 rounded-lg text-xs font-medium text-gray-600 hover:text-rose-700 hover:bg-rose-50 transition-colors flex items-center gap-2"
              >
                <ArrowRightOnRectangle className="w-4 h-4" />
                <span>Log Out</span>
              </button>
            </li>
          </ul>
        </div>
      </div>
    </div>
  )
}

type AccountNavLinkProps = {
  href: string
  route: string
  children: React.ReactNode
  "data-testid"?: string
}

const AccountNavLink = ({
  href,
  route,
  children,
  "data-testid": dataTestId,
}: AccountNavLinkProps) => {
  const { countryCode }: { countryCode: string } = useParams()

  const active = route.split(countryCode)[1] === href
  return (
    <LocalizedClientLink
      href={href}
      className={clx(
        "block px-3 py-2.5 rounded-lg text-xs font-medium transition-all",
        active
          ? "bg-white text-black font-semibold shadow-2xs border-l-2 border-[#cda434]"
          : "text-gray-600 hover:text-black hover:bg-white/60"
      )}
      data-testid={dataTestId}
    >
      {children}
    </LocalizedClientLink>
  )
}

export default AccountNav
