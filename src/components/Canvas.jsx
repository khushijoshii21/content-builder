import { SortableContext, verticalListSortingStrategy } from '@dnd-kit/sortable'
import { useDroppable } from '@dnd-kit/core'
import { LayoutTemplate } from 'lucide-react'
import BlockWrapper from './BlockWrapper'
import HeaderBlock from './blocks/HeaderBlock'
import TextBlock from './blocks/TextBlock'
import ImageBlock from './blocks/ImageBlock'
import MarkdownBlock from './blocks/MarkdownBlock'
import { BLOCK_TYPES } from '../utils/blockHelpers'

const BLOCK_COMPONENTS = {
  [BLOCK_TYPES.HEADER]: HeaderBlock,
  [BLOCK_TYPES.TEXT]: TextBlock,
  [BLOCK_TYPES.IMAGE]: ImageBlock,
  [BLOCK_TYPES.MARKDOWN]: MarkdownBlock,
}

export default function Canvas({ blocks, selectedId, onSelect, onRemove }) {
  const { setNodeRef } = useDroppable({ id: 'canvas' })

  return (
    <main className="flex-1 flex flex-col gap-3 min-h-full" ref={setNodeRef}>
      {blocks.length === 0 ? (
        <div className="flex-1 flex flex-col items-center justify-center text-center py-24 border-2 border-dashed border-gray-200 rounded-2xl bg-gray-50">
          <LayoutTemplate size={40} className="text-gray-300 mb-4" />
          <p className="text-gray-400 font-semibold text-lg">Your canvas is empty</p>
          <p className="text-gray-300 text-sm mt-1">Click any block from the left panel to add it</p>
        </div>
      ) : (
        <SortableContext items={blocks.map(b => b.id)} strategy={verticalListSortingStrategy}>
          {blocks.map(block => {
            const BlockComponent = BLOCK_COMPONENTS[block.type]
            return (
              <BlockWrapper
                key={block.id}
                block={block}
                isSelected={selectedId === block.id}
                onSelect={onSelect}
                onRemove={onRemove}
              >
                <BlockComponent data={block.data} />
              </BlockWrapper>
            )
          })}
        </SortableContext>
      )}
    </main>
  )
}