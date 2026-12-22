import { HttpTypes } from "@medusajs/types"
import { Table, Text } from "@modules/common/components/ui"

import LineItemOptions from "@modules/common/components/line-item-options"
import LineItemPrice from "@modules/common/components/line-item-price"
import LineItemUnitPrice from "@modules/common/components/line-item-unit-price"
import Thumbnail from "@modules/products/components/thumbnail"

type ItemProps = {
  item: HttpTypes.StoreCartLineItem | HttpTypes.StoreOrderLineItem
  currencyCode: string
}

const Item = ({ item, currencyCode }: ItemProps) => {
  return (
    <Table.Row
      className="w-full border-b border-gray-100 hover:bg-[#faf9f7]/40 transition-colors"
      data-testid="product-row"
    >
      <Table.Cell className="!pl-0 py-4 w-20 sm:w-24">
        <div className="w-16 h-20 sm:w-20 sm:h-24 rounded-lg overflow-hidden border border-gray-200/80 bg-gray-50 flex items-center justify-center shadow-2xs">
          <Thumbnail thumbnail={item.thumbnail} size="square" />
        </div>
      </Table.Cell>

      <Table.Cell className="text-left py-4 pr-4">
        <Text
          className="text-sm sm:text-base font-semibold text-gray-900 leading-snug"
          data-testid="product-name"
        >
          {item.product_title}
        </Text>
        <div className="mt-1">
          <LineItemOptions
            variant={item.variant}
            data-testid="product-variant"
          />
        </div>
      </Table.Cell>

      <Table.Cell className="!pr-0 py-4 text-right">
        <div className="flex flex-col items-end justify-center">
          <div className="flex items-center gap-x-1.5 text-xs text-gray-500 mb-0.5">
            <span
              className="inline-flex items-center justify-center px-2 py-0.5 rounded-full bg-gray-100 text-gray-700 font-medium text-[11px]"
              data-testid="product-quantity"
            >
              Qty: {item.quantity}
            </span>
            <span className="text-gray-400">×</span>
            <LineItemUnitPrice
              item={item}
              style="tight"
              currencyCode={currencyCode}
            />
          </div>

          <div className="text-sm sm:text-base font-semibold text-gray-900">
            <LineItemPrice
              item={item}
              style="tight"
              currencyCode={currencyCode}
            />
          </div>
        </div>
      </Table.Cell>
    </Table.Row>
  )
}

export default Item
