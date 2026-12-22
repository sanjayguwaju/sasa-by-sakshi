import TransferActions from "@modules/order/components/transfer-actions"

export default async function TransferPage({
  params,
}: {
  params: { id: string; token: string }
}) {
  const { id, token } = params

  return (
    <div className="max-w-xl w-full mx-auto px-4 sm:px-6 py-12 sm:py-16">
      <div className="bg-[#faf9f7] border border-neutral-200/80 rounded-2xl p-6 sm:p-8 shadow-xs">
        {/* Badge Header */}
        <div className="inline-flex items-center gap-1.5 mb-3">
          <span className="w-1.5 h-1.5 rounded-full bg-[#cda434]" />
          <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#cda434]">
            Atelier Order Handover
          </span>
        </div>

        <h1 
          className="text-2xl sm:text-3xl font-bold uppercase tracking-tight text-neutral-950 mb-3"
          style={{ fontFamily: "'Georgia', 'Times New Roman', serif" }}
        >
          Transfer Request
        </h1>

        <div className="inline-block px-3 py-1 bg-white border border-neutral-200 rounded-md text-xs font-mono text-neutral-700 mb-6">
          Order ID: <span className="font-bold text-black">{id}</span>
        </div>

        <p className="text-xs sm:text-sm text-neutral-600 font-light leading-relaxed mb-4">
          You have received an authorization request to transfer ownership of this atelier order.
          If you accept, the new owner will assume all rights, order history, and delivery details for this piece.
        </p>

        <div className="p-4 bg-amber-50/60 border border-amber-200/60 rounded-xl mb-6 text-xs text-amber-900 leading-relaxed font-light">
          <strong className="font-semibold text-amber-950 block mb-0.5">Important Security Notice:</strong>
          If you do not recognize this request or wish to retain your order, simply decline or close this window. Your order remains completely secure under your account.
        </div>

        <div className="pt-4 border-t border-neutral-200/80">
          <TransferActions id={id} token={token} />
        </div>
      </div>
    </div>
  )
}
