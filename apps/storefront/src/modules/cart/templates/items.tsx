import repeat from "@lib/util/repeat"
import { HttpTypes } from "@medusajs/types"
import { Table } from "@modules/common/components/ui"

import Item from "@modules/cart/components/item"
import SkeletonLineItem from "@modules/skeletons/components/skeleton-line-item"

type ItemsTemplateProps = {
  cart?: HttpTypes.StoreCart
}

const ItemsTemplate = ({ cart }: ItemsTemplateProps) => {
  const items = cart?.items
  const totalCount = items?.reduce((acc, item) => acc + item.quantity, 0) ?? 0

  return (
    <div>
      <div className="pb-4 flex items-center justify-between border-b border-gray-200">
        <div className="flex items-center gap-2">
          <span className="w-1.5 h-1.5 rounded-full bg-[#cda434]" />
          <h1
            className="text-xl sm:text-2xl font-bold uppercase tracking-tight text-black"
            style={{ fontFamily: "'Georgia', 'Times New Roman', serif" }}
          >
            Shopping Bag
          </h1>
        </div>
        <span className="text-xs text-gray-500 font-medium">
          {totalCount} {totalCount === 1 ? "piece" : "pieces"}
        </span>
      </div>

      <div className="mt-4 border border-gray-200/80 rounded-2xl overflow-hidden bg-white">
        <Table>
          <Table.Header className="bg-[#faf9f7] border-b border-gray-200/80">
            <Table.Row className="text-[11px] font-bold uppercase tracking-[0.15em] text-gray-500">
              <Table.HeaderCell className="!pl-4 py-3">Piece</Table.HeaderCell>
              <Table.HeaderCell className="py-3"></Table.HeaderCell>
              <Table.HeaderCell className="py-3">Quantity</Table.HeaderCell>
              <Table.HeaderCell className="hidden small:table-cell py-3">
                Unit Price
              </Table.HeaderCell>
              <Table.HeaderCell className="!pr-4 py-3 text-right">
                Total
              </Table.HeaderCell>
            </Table.Row>
          </Table.Header>
          <Table.Body className="divide-y divide-gray-100">
            {items
              ? items
                  .sort((a, b) => {
                    return (a.created_at ?? "") > (b.created_at ?? "") ? -1 : 1
                  })
                  .map((item) => {
                    return (
                      <Item
                        key={item.id}
                        item={item}
                        currencyCode={cart?.currency_code}
                      />
                    )
                  })
              : repeat(3).map((i) => {
                  return <SkeletonLineItem key={i} />
                })}
          </Table.Body>
        </Table>
      </div>
    </div>
  )
}

export default ItemsTemplate
