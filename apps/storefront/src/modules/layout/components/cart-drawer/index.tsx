"use client"

import React, { Fragment, useState, useTransition } from "react"
import { Dialog, Transition } from "@headlessui/react"
import { HttpTypes } from "@medusajs/types"
import { convertToLocale } from "@lib/util/money"
import { updateLineItem, deleteLineItem } from "@lib/data/cart"
import { useCartDrawer } from "@lib/context/cart-drawer-context"
import { BRAND } from "@lib/constants/brand"
import Thumbnail from "@modules/products/components/thumbnail"
import LocalizedClientLink from "@modules/common/components/localized-client-link"
import {
  X,
  ShoppingBag,
  Plus,
  Minus,
  Trash2,
  Sparkles,
  ArrowRight,
  Truck,
  RefreshCw,
  MessageCircle,
} from "lucide-react"

type CartDrawerProps = {
  cart?: HttpTypes.StoreCart | null
}

const FREE_SHIPPING_THRESHOLD = 3000

export default function CartDrawer({ cart }: CartDrawerProps) {
  const { isOpen, closeCart } = useCartDrawer()
  const [updatingItemId, setUpdatingItemId] = useState<string | null>(null)
  const [, startTransition] = useTransition()

  const items = cart?.items || []
  const totalItems = items.reduce((acc, item) => acc + item.quantity, 0)
  const subtotal = cart?.subtotal ?? 0
  const currency_code = cart?.currency_code || "npr"

  const amountRemaining = Math.max(0, FREE_SHIPPING_THRESHOLD - subtotal)
  const progressPercent = Math.min(
    100,
    Math.round((subtotal / FREE_SHIPPING_THRESHOLD) * 100)
  )

  const handleUpdateQuantity = (lineId: string, currentQty: number, delta: number) => {
    const nextQty = currentQty + delta
    setUpdatingItemId(lineId)
    startTransition(async () => {
      try {
        if (nextQty <= 0) {
          await deleteLineItem(lineId)
        } else {
          await updateLineItem({ lineId, quantity: nextQty })
        }
      } catch (err) {
        console.error("Failed to update quantity:", err)
      } finally {
        setUpdatingItemId(null)
      }
    })
  }

  const handleDeleteItem = (lineId: string) => {
    setUpdatingItemId(lineId)
    startTransition(async () => {
      try {
        await deleteLineItem(lineId)
      } catch (err) {
        console.error("Failed to delete line item:", err)
      } finally {
        setUpdatingItemId(null)
      }
    })
  }

  const whatsappStylistUrl = BRAND.getWhatsappInquiryUrl()

  return (
    <Transition show={isOpen} as={Fragment}>
      <Dialog as="div" className="relative z-[80]" onClose={closeCart}>
        {/* Backdrop */}
        <Transition.Child
          as={Fragment}
          enter="ease-out duration-300"
          enterFrom="opacity-0"
          enterTo="opacity-100"
          leave="ease-in duration-200"
          leaveFrom="opacity-100"
          leaveTo="opacity-0"
        >
          <div className="fixed inset-0 bg-black/60 backdrop-blur-xs transition-opacity" />
        </Transition.Child>

        <div className="fixed inset-0 overflow-hidden">
          <div className="absolute inset-0 overflow-hidden">
            <div className="pointer-events-none fixed inset-y-0 right-0 flex max-w-full pl-6 sm:pl-10">
              <Transition.Child
                as={Fragment}
                enter="transform transition ease-in-out duration-300"
                enterFrom="translate-x-full"
                enterTo="translate-x-0"
                leave="transform transition ease-in-out duration-300"
                leaveFrom="translate-x-0"
                leaveTo="translate-x-full"
              >
                <Dialog.Panel className="pointer-events-auto w-screen max-w-md sm:max-w-lg bg-white shadow-2xl flex flex-col justify-between">
                  {/* Drawer Header */}
                  <div className="px-5 py-4 border-b border-gray-100 flex items-center justify-between bg-[#faf9f7]/60">
                    <div className="flex items-center gap-2.5">
                      <h2
                        className="text-lg sm:text-xl font-bold uppercase tracking-wider text-neutral-950"
                        style={{ fontFamily: "'Georgia', 'Times New Roman', serif" }}
                      >
                        Shopping Bag
                      </h2>
                      <span className="px-2 py-0.5 rounded-full bg-neutral-200/80 text-neutral-800 text-[11px] font-bold">
                        {totalItems} {totalItems === 1 ? "piece" : "pieces"}
                      </span>
                    </div>
                    <button
                      onClick={closeCart}
                      className="p-1.5 rounded-full text-neutral-400 hover:text-black hover:bg-neutral-100 transition-colors"
                      aria-label="Close cart drawer"
                    >
                      <X className="w-5 h-5" />
                    </button>
                  </div>

                  {/* Free Shipping Progress Meter */}
                  <div className="bg-[#faf9f7] px-5 py-3 border-b border-amber-100/60">
                    <div className="flex items-center justify-between text-xs mb-1.5">
                      {amountRemaining > 0 ? (
                        <p className="text-neutral-700 font-medium text-[11px] sm:text-xs">
                          Add{" "}
                          <strong className="text-black font-semibold">
                            {convertToLocale({
                              amount: amountRemaining,
                              currency_code,
                            })}
                          </strong>{" "}
                          more for <span className="text-[#9e7c1d] font-semibold">Free Valley Delivery</span>
                        </p>
                      ) : (
                        <p className="text-emerald-800 font-semibold flex items-center gap-1.5 text-[11px] sm:text-xs">
                          <Sparkles className="w-3.5 h-3.5 text-emerald-600" />
                          Unlocked: Free Delivery inside Kathmandu Valley!
                        </p>
                      )}
                      <span className="text-[10px] text-neutral-400 font-semibold">
                        {progressPercent}%
                      </span>
                    </div>
                    <div className="w-full h-1.5 bg-neutral-200/70 rounded-full overflow-hidden">
                      <div
                        className="h-full bg-gradient-to-r from-[#cda434] to-amber-600 rounded-full transition-all duration-500 ease-out"
                        style={{ width: `${progressPercent}%` }}
                      />
                    </div>
                  </div>

                  {/* Drawer Body / Items List */}
                  <div className="flex-1 overflow-y-auto px-5 py-4 divide-y divide-gray-100">
                    {items.length === 0 ? (
                      <div className="h-full flex flex-col items-center justify-center text-center py-16 px-4">
                        <div className="w-16 h-16 rounded-full bg-amber-50 border border-amber-200/60 flex items-center justify-center mb-4">
                          <ShoppingBag className="w-7 h-7 text-[#cda434]" />
                        </div>
                        <h3
                          className="text-base sm:text-lg font-bold uppercase tracking-wider text-black mb-2"
                          style={{ fontFamily: "'Georgia', 'Times New Roman', serif" }}
                        >
                          Your Bag is Empty
                        </h3>
                        <p className="text-xs text-neutral-500 font-light leading-relaxed max-w-xs mb-6">
                          Explore our collection of handcrafted festive Kurthas and contemporary ethnic wear designed in Nepal.
                        </p>
                        <LocalizedClientLink
                          href="/store"
                          onClick={closeCart}
                          className="px-6 py-3 bg-black hover:bg-[#cda434] text-white hover:text-black font-semibold text-xs uppercase tracking-wider rounded-xl transition-all shadow-sm"
                        >
                          Explore Kurtha Collection
                        </LocalizedClientLink>
                      </div>
                    ) : (
                      <div className="space-y-4 py-1">
                        {items
                          .sort((a, b) => {
                            return (a.created_at ?? "") > (b.created_at ?? "") ? -1 : 1
                          })
                          .map((item) => {
                            const isUpdating = updatingItemId === item.id
                            const unitPrice = item.unit_price ?? 0
                            const lineTotal = unitPrice * item.quantity

                            return (
                              <div
                                key={item.id}
                                className="flex gap-4 pt-4 first:pt-0 group"
                                data-testid="cart-drawer-item"
                              >
                                {/* Thumbnail */}
                                <LocalizedClientLink
                                  href={`/products/${item.product_handle}`}
                                  onClick={closeCart}
                                  className="w-20 h-24 sm:w-22 sm:h-28 rounded-lg overflow-hidden border border-gray-200/70 bg-stone-50 shrink-0 relative block"
                                >
                                  <Thumbnail
                                    thumbnail={item.thumbnail}
                                    images={item.variant?.product?.images}
                                    size="square"
                                  />
                                </LocalizedClientLink>

                                {/* Item Info & Controls */}
                                <div className="flex-1 flex flex-col justify-between text-xs">
                                  <div>
                                    <div className="flex items-start justify-between gap-2">
                                      <LocalizedClientLink
                                        href={`/products/${item.product_handle}`}
                                        onClick={closeCart}
                                        className="font-semibold text-neutral-900 hover:text-[#cda434] transition-colors line-clamp-2 leading-snug"
                                      >
                                        {item.product_title}
                                      </LocalizedClientLink>
                                      <button
                                        onClick={() => handleDeleteItem(item.id)}
                                        disabled={isUpdating}
                                        className="text-neutral-400 hover:text-rose-600 transition-colors p-1 -mr-1"
                                        aria-label="Remove item"
                                      >
                                        <Trash2 className="w-3.5 h-3.5" />
                                      </button>
                                    </div>

                                    {/* Variant Pill (e.g. Size: M) */}
                                    {item.variant && (
                                      <div className="mt-1 flex items-center gap-2 text-[11px] text-neutral-500">
                                        {item.variant.title && (
                                          <span className="bg-neutral-100 px-2 py-0.5 rounded text-neutral-700 font-medium">
                                            {item.variant.title}
                                          </span>
                                        )}
                                      </div>
                                    )}
                                  </div>

                                  {/* Quantity Stepper & Price */}
                                  <div className="flex items-center justify-between pt-2">
                                    {/* Interactive Stepper */}
                                    <div className="flex items-center border border-neutral-200 rounded-lg bg-white overflow-hidden shadow-2xs">
                                      <button
                                        onClick={() =>
                                          handleUpdateQuantity(item.id, item.quantity, -1)
                                        }
                                        disabled={isUpdating}
                                        className="w-7 h-7 flex items-center justify-center text-neutral-600 hover:bg-neutral-100 active:bg-neutral-200 transition-colors disabled:opacity-50"
                                        aria-label="Decrease quantity"
                                      >
                                        <Minus className="w-3 h-3" />
                                      </button>
                                      <span className="w-8 text-center text-xs font-semibold text-neutral-900 select-none">
                                        {isUpdating ? (
                                          <span className="inline-block w-2.5 h-2.5 border border-neutral-400 border-t-transparent rounded-full animate-spin" />
                                        ) : (
                                          item.quantity
                                        )}
                                      </span>
                                      <button
                                        onClick={() =>
                                          handleUpdateQuantity(item.id, item.quantity, 1)
                                        }
                                        disabled={isUpdating}
                                        className="w-7 h-7 flex items-center justify-center text-neutral-600 hover:bg-neutral-100 active:bg-neutral-200 transition-colors disabled:opacity-50"
                                        aria-label="Increase quantity"
                                      >
                                        <Plus className="w-3 h-3" />
                                      </button>
                                    </div>

                                    {/* Line Total */}
                                    <div className="text-right">
                                      <p className="font-bold text-neutral-950 text-sm">
                                        {convertToLocale({
                                          amount: lineTotal,
                                          currency_code,
                                        })}
                                      </p>
                                    </div>
                                  </div>
                                </div>
                              </div>
                            )
                          })}
                      </div>
                    )}
                  </div>

                  {/* Drawer Footer & Checkout CTAs */}
                  {items.length > 0 && (
                    <div className="border-t border-gray-100 bg-[#faf9f7] p-5 space-y-3 shadow-lg">
                      {/* Subtotal */}
                      <div className="flex items-center justify-between text-xs">
                        <div>
                          <span className="font-bold text-neutral-900 text-sm">Subtotal</span>
                          <p className="text-[10px] text-neutral-400">
                            Taxes & delivery calculated at checkout
                          </p>
                        </div>
                        <span className="text-base font-bold text-neutral-950">
                          {convertToLocale({
                            amount: subtotal,
                            currency_code,
                          })}
                        </span>
                      </div>

                      {/* Primary Action: Direct Checkout */}
                      <LocalizedClientLink
                        href="/checkout"
                        onClick={closeCart}
                        className="w-full py-3.5 bg-neutral-950 hover:bg-[#cda434] text-white hover:text-neutral-950 font-bold text-xs uppercase tracking-widest rounded-xl transition-all shadow-sm flex items-center justify-center gap-2 group cursor-pointer"
                        data-testid="drawer-checkout-button"
                      >
                        <span>Proceed to Checkout</span>
                        <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                      </LocalizedClientLink>

                      {/* Secondary Action: View Full Bag */}
                      <LocalizedClientLink
                        href="/cart"
                        onClick={closeCart}
                        className="w-full py-2.5 bg-white hover:bg-neutral-50 border border-neutral-300 text-neutral-800 hover:text-black font-semibold text-xs uppercase tracking-wider rounded-xl transition-all text-center block shadow-2xs cursor-pointer"
                        data-testid="drawer-view-bag-button"
                      >
                        View Full Bag
                      </LocalizedClientLink>

                      {/* Trust Highlights */}
                      <div className="pt-2 border-t border-gray-200/60 flex items-center justify-between text-[10px] text-neutral-500 font-medium">
                        <span className="flex items-center gap-1">
                          <Truck className="w-3 h-3 text-[#cda434]" /> 24–48h Valley Courier
                        </span>
                        <span>•</span>
                        <span className="flex items-center gap-1">
                          <RefreshCw className="w-3 h-3 text-[#cda434]" /> Easy Exchange
                        </span>
                        <span>•</span>
                        <a
                          href={whatsappStylistUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-emerald-700 hover:underline flex items-center gap-1 font-semibold"
                        >
                          <MessageCircle className="w-3 h-3 text-[#25D366]" /> Sizing Help
                        </a>
                      </div>
                    </div>
                  )}
                </Dialog.Panel>
              </Transition.Child>
            </div>
          </div>
        </div>
      </Dialog>
    </Transition>
  )
}
