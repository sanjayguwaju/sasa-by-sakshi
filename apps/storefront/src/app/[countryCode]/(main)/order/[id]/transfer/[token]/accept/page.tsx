import { acceptTransferRequest } from "@lib/data/orders"
import LocalizedClientLink from "@modules/common/components/localized-client-link"
import { Check, X } from "lucide-react"

export default async function TransferAcceptPage({
  params,
}: {
  params: { id: string; token: string }
}) {
  const { id, token } = params
  const { success, error } = await acceptTransferRequest(id, token)

  return (
    <div className="max-w-xl w-full mx-auto px-4 sm:px-6 py-16">
      <div className="bg-[#faf9f7] border border-neutral-200/80 rounded-2xl p-8 sm:p-10 shadow-xs text-center">
        {success ? (
          <>
            <div className="w-14 h-14 mx-auto mb-5 rounded-full bg-emerald-100/70 text-emerald-700 flex items-center justify-center">
              <Check className="w-7 h-7 stroke-[2.5]" />
            </div>
            <div className="inline-flex items-center gap-1.5 mb-2">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-600" />
              <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-emerald-700">
                Transfer Authorized
              </span>
            </div>
            <h1 
              className="text-2xl sm:text-3xl font-bold uppercase tracking-tight text-neutral-950 mb-3"
              style={{ fontFamily: "'Georgia', 'Times New Roman', serif" }}
            >
              Order Transferred
            </h1>
            <p className="text-xs sm:text-sm text-neutral-600 font-light leading-relaxed max-w-md mx-auto mb-8">
              Ownership of order <span className="font-mono font-medium text-black">#{id}</span> has been successfully transferred to the new recipient.
            </p>
            <LocalizedClientLink
              href="/account"
              className="inline-flex items-center justify-center px-6 py-3 bg-black text-white text-xs font-semibold uppercase tracking-wider rounded-sm hover:bg-[#cda434] transition-colors"
            >
              Return to Member Lounge
            </LocalizedClientLink>
          </>
        ) : (
          <>
            <div className="w-14 h-14 mx-auto mb-5 rounded-full bg-rose-100/70 text-rose-700 flex items-center justify-center">
              <X className="w-7 h-7 stroke-[2.5]" />
            </div>
            <h1 
              className="text-2xl sm:text-3xl font-bold uppercase tracking-tight text-neutral-950 mb-3"
              style={{ fontFamily: "'Georgia', 'Times New Roman', serif" }}
            >
              Transfer Authorization Error
            </h1>
            <p className="text-xs sm:text-sm text-neutral-600 font-light leading-relaxed max-w-md mx-auto mb-4">
              There was an issue approving the transfer request. The link may have expired or already been utilized.
            </p>
            {error && (
              <p className="text-xs text-rose-600 font-mono bg-rose-50 p-2.5 rounded border border-rose-200 mb-6">
                {error}
              </p>
            )}
            <LocalizedClientLink
              href="/"
              className="inline-flex items-center justify-center px-6 py-3 bg-black text-white text-xs font-semibold uppercase tracking-wider rounded-sm hover:bg-[#cda434] transition-colors"
            >
              Return to Boutique
            </LocalizedClientLink>
          </>
        )}
      </div>
    </div>
  )
}
