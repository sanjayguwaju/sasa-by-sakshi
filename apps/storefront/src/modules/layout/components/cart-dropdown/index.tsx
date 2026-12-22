"use client"

import { useCartDrawer } from "@lib/context/cart-drawer-context"
import { HttpTypes } from "@medusajs/types"
import { ShoppingBag } from "lucide-react"

type CartDropdownProps = {
  cart?: HttpTypes.StoreCart | null
}

export default function CartDropdown({ cart: cartState }: CartDropdownProps) {
  const { openCart } = useCartDrawer()

  const totalItems =
    cartState?.items?.reduce((acc, item) => {
      return acc + item.quantity
    }, 0) || 0

  return (
    <button
      onClick={openCart}
      type="button"
      className="relative text-gray-700 hover:text-black transition-colors duration-200 flex items-center p-2 rounded-full hover:bg-stone-100 cursor-pointer"
      data-testid="nav-cart-link"
      aria-label={`Shopping Bag, ${totalItems} pieces`}
    >
      <ShoppingBag className="w-[19px] h-[19px]" strokeWidth={1.75} />
      {totalItems > 0 && (
        <span className="absolute -top-0.5 -right-0.5 bg-black text-white text-[9px] font-bold min-w-[17px] h-[17px] px-1 rounded-full flex items-center justify-center leading-none shadow-xs border-2 border-white">
          {totalItems > 99 ? "99+" : totalItems}
        </span>
      )}
    </button>
  )
}
