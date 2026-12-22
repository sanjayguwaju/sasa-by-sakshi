import repeat from "@lib/util/repeat"
import { HttpTypes } from "@medusajs/types"
import { Table } from "@modules/common/components/ui"

import Item from "@modules/order/components/item"
import SkeletonLineItem from "@modules/skeletons/components/skeleton-line-item"

type ItemsProps = {
  order: HttpTypes.StoreOrder
}

const Items = ({ order }: ItemsProps) => {
  const items = order.items

  return (
    <div className="flex flex-col my-4">
      <div className="border border-gray-200/80 rounded-xl overflow-hidden bg-white">
        <Table>
          <Table.Header className="bg-[#faf9f7] border-b border-gray-200/80">
            <Table.Row className="text-[11px] font-bold uppercase tracking-[0.15em] text-gray-500">
              <Table.HeaderCell className="!pl-4 py-3">Piece</Table.HeaderCell>
              <Table.HeaderCell className="py-3">Description</Table.HeaderCell>
              <Table.HeaderCell className="!pr-4 py-3 text-right">
                Amount
              </Table.HeaderCell>
            </Table.Row>
          </Table.Header>
          <Table.Body data-testid="products-table" className="px-4">
            {items?.length
              ? items
                  .sort((a, b) => {
                    return (a.created_at ?? "") > (b.created_at ?? "") ? -1 : 1
                  })
                  .map((item) => {
                    return (
                      <Item
                        key={item.id}
                        item={item}
                        currencyCode={order.currency_code}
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

export default Items
