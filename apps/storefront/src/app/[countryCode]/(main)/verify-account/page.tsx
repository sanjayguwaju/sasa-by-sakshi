import { Metadata } from "next"
import { Suspense } from "react"
import VerifyAccount from "@modules/account/components/verify-account"

export const metadata: Metadata = {
  title: "Verify Your Email | Sasa by Sakshi",
  description: "Verify your email address to access your Sasa by Sakshi member lounge.",
}

export default function VerifyAccountPage() {
  return (
    <div className="w-full flex justify-center px-4 py-16">
      <Suspense
        fallback={
          <div className="py-20 flex justify-center">
            <div className="w-6 h-6 border-2 border-black border-t-transparent rounded-full animate-spin" />
          </div>
        }
      >
        <VerifyAccount />
      </Suspense>
    </div>
  )
}
