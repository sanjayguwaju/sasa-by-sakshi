"use client"

import { Badge, Heading, Input, Label, Text } from "@modules/common/components/ui"
import React from "react"

import { applyPromotions } from "@lib/data/cart"
import { convertToLocale } from "@lib/util/money"
import { HttpTypes } from "@medusajs/types"
import Trash from "@modules/common/icons/trash"
import ErrorMessage from "../error-message"
import { SubmitButton } from "../submit-button"
import { Tag } from "lucide-react"

type DiscountCodeProps = {
  cart: HttpTypes.StoreCart
}

const DiscountCode: React.FC<DiscountCodeProps> = ({ cart }) => {
  const [isOpen, setIsOpen] = React.useState(false)
  const [errorMessage, setErrorMessage] = React.useState("")

  const { promotions = [] } = cart
  const removePromotionCode = async (code: string) => {
    const validPromotions = promotions.filter(
      (promotion) => promotion.code !== code
    )

    await applyPromotions(
      validPromotions.filter((p) => p.code !== undefined).map((p) => p.code!)
    )
  }

  const addPromotionCode = async (formData: FormData) => {
    setErrorMessage("")

    const code = formData.get("code")
    if (!code) {
      return
    }
    const input = document.getElementById("promotion-input") as HTMLInputElement
    const codes = promotions
      .filter((p) => p.code !== undefined)
      .map((p) => p.code!)
    codes.push(code.toString())

    try {
      await applyPromotions(codes)
    } catch (e) {
      setErrorMessage(e instanceof Error ? e.message : String(e))
    }

    if (input) {
      input.value = ""
    }
  }

  return (
    <div className="w-full">
      <form action={(a) => addPromotionCode(a)} className="w-full">
        {!isOpen ? (
          <button
            onClick={() => setIsOpen(true)}
            type="button"
            className="flex items-center gap-1.5 text-xs font-semibold text-neutral-700 hover:text-[#cda434] transition-colors py-1"
            data-testid="add-discount-button"
          >
            <Tag className="w-3.5 h-3.5 text-[#cda434]" />
            <span>Have a promotion code?</span>
          </button>
        ) : (
          <div className="space-y-2">
            <div className="flex w-full gap-x-2">
              <input
                className="flex-1 h-10 px-3.5 text-xs bg-white border border-neutral-300 rounded-xl placeholder:text-neutral-400 focus:outline-none focus:border-neutral-900 focus:ring-1 focus:ring-neutral-900 uppercase font-mono tracking-wider transition-colors"
                id="promotion-input"
                name="code"
                type="text"
                placeholder="PROMO CODE"
                autoFocus={false}
                data-testid="discount-input"
              />
              <SubmitButton
                variant="secondary"
                className="h-10 px-4 text-xs font-bold uppercase tracking-wider bg-neutral-950 text-white hover:bg-[#cda434] hover:text-neutral-950 rounded-xl transition-all shadow-2xs"
                data-testid="discount-apply-button"
              >
                Apply
              </SubmitButton>
            </div>

            <ErrorMessage
              error={errorMessage}
              data-testid="discount-error-message"
            />
          </div>
        )}
      </form>

      {promotions.length > 0 && (
        <div className="w-full mt-3 pt-3 border-t border-neutral-200/60">
          <div className="flex flex-col w-full gap-2">
            <span className="text-[11px] font-bold uppercase tracking-wider text-neutral-500">
              Applied Promo:
            </span>

            {promotions.map((promotion) => {
              return (
                <div
                  key={promotion.id}
                  className="flex items-center justify-between w-full bg-white/80 border border-neutral-200 rounded-lg px-3 py-2 text-xs"
                  data-testid="discount-row"
                >
                  <div className="flex items-center gap-2 truncate">
                    <span className="font-mono font-bold text-neutral-900 bg-neutral-100 px-2 py-0.5 rounded text-[11px]" data-testid="discount-code">
                      {promotion.code}
                    </span>
                    {promotion.application_method?.value !== undefined && (
                      <span className="text-emerald-700 font-semibold text-[11px]">
                        {promotion.application_method.type === "percentage"
                          ? `(-${promotion.application_method.value}%)`
                          : `(-${convertToLocale({
                              amount: +promotion.application_method.value,
                              currency_code:
                                promotion.application_method.currency_code ?? "NPR",
                            })})`}
                      </span>
                    )}
                  </div>
                  {!promotion.is_automatic && (
                    <button
                      className="text-neutral-400 hover:text-rose-600 p-1 transition-colors"
                      onClick={() => {
                        if (!promotion.code) return
                        removePromotionCode(promotion.code)
                      }}
                      data-testid="remove-discount-button"
                      title="Remove promo code"
                    >
                      <Trash size={14} />
                      <span className="sr-only">
                        Remove discount code
                      </span>
                    </button>
                  )}
                </div>
              )
            })}
          </div>
        </div>
      )}
    </div>
  )
}

export default DiscountCode
