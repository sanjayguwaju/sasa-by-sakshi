import { Metadata } from "next"
import { notFound } from "next/navigation"

import AddressBook from "@modules/account/components/address-book"
import { getRegion } from "@lib/data/regions"
import { retrieveCustomer } from "@lib/data/customer"

export const metadata: Metadata = {
  title: "Address Book | Sasa by Sakshi",
  description: "Manage your delivery and shipping addresses for Sasa by Sakshi.",
}

export default async function Addresses(props: {
  params: Promise<{ countryCode: string }>
}) {
  const params = await props.params
  const { countryCode } = params
  const customer = await retrieveCustomer()
  const region = await getRegion(countryCode)

  if (!customer || !region) {
    notFound()
  }

  return (
    <div className="w-full" data-testid="addresses-page-wrapper">
      <div className="mb-8 flex flex-col gap-y-2">
        <div className="inline-flex items-center gap-1.5 mb-1">
          <span className="w-1.5 h-1.5 rounded-full bg-[#cda434]" />
          <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#cda434]">
            Patron Address Book
          </span>
        </div>
        <h1 
          className="text-2xl sm:text-3xl font-bold uppercase tracking-tight text-neutral-950"
          style={{ fontFamily: "'Georgia', 'Times New Roman', serif" }}
        >
          Shipping Addresses
        </h1>
        <p className="text-xs sm:text-sm text-neutral-600 font-light leading-relaxed max-w-xl">
          Maintain your preferred destinations for doorstep courier deliveries across Nepal and worldwide express dispatch.
        </p>
      </div>
      <AddressBook customer={customer} region={region} />
    </div>
  )
}
