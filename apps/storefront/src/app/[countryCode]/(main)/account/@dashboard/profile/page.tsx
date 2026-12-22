import { Metadata } from "next"

import ProfilePhone from "@modules/account//components/profile-phone"
import ProfileBillingAddress from "@modules/account/components/profile-billing-address"
import ProfileEmail from "@modules/account/components/profile-email"
import ProfileName from "@modules/account/components/profile-name"
import { notFound } from "next/navigation"
import { listRegions } from "@lib/data/regions"
import { retrieveCustomer } from "@lib/data/customer"

export const metadata: Metadata = {
  title: "Profile | Sasa by Sakshi",
  description: "View and edit your Sasa by Sakshi member profile.",
}

export default async function Profile() {
  const customer = await retrieveCustomer()
  const regions = await listRegions()

  if (!customer || !regions) {
    notFound()
  }

  return (
    <div className="w-full" data-testid="profile-page-wrapper">
      <div className="mb-8 flex flex-col gap-y-2">
        <div className="inline-flex items-center gap-1.5 mb-1">
          <span className="w-1.5 h-1.5 rounded-full bg-[#cda434]" />
          <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#cda434]">
            Patron Profile & Concierge
          </span>
        </div>
        <h1 
          className="text-2xl sm:text-3xl font-bold uppercase tracking-tight text-neutral-950"
          style={{ fontFamily: "'Georgia', 'Times New Roman', serif" }}
        >
          Personal Profile
        </h1>
        <p className="text-xs sm:text-sm text-neutral-600 font-light leading-relaxed max-w-xl">
          Review and update your contact credentials and default billing preferences.
        </p>
      </div>
      <div className="flex flex-col gap-y-8 w-full bg-[#faf9f7] border border-neutral-200/80 rounded-2xl p-6 sm:p-8 shadow-xs">
        <ProfileName customer={customer} />
        <Divider />
        <ProfileEmail customer={customer} />
        <Divider />
        <ProfilePhone customer={customer} />
        <Divider />
        <ProfileBillingAddress customer={customer} regions={regions} />
      </div>
    </div>
  )
}

const Divider = () => {
  return <div className="w-full h-px bg-neutral-200/70" />
}
