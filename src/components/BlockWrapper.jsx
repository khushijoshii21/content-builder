import { useSortable } from '@dnd-kit/sortable'
import { CSS } from '@dnd-kit/utilities'
import { GripVertical, Trash2 } from 'lucide-react'
import { BLOCK_META } from '../utils/blockHelpers'

export default function BlockWrapper({ block, isSelected, onSelect, onRemove, children }) {
  const {
    attributes,
    listeners,
    setNodeRef,
    transform,
    transition,
    isDragging,
  } = useSortable({ id: block.id })

  const style = {
    transform: CSS.Transform.toString(transform),
    transition,
    opacity: isDragging ? 0.4 : 1,
  }

  const meta = BLOCK_META[block.type]

  return (
    <div
      ref={setNodeRef}
      style={style}
      onClick={() => onSelect(block.id)}
      className={`group relative bg-white rounded-2xl border-2 transition-all duration-200 cursor-pointer
        ${isSelected
          ? 'border-indigo-400 shadow-lg shadow-indigo-100'
          : 'border-gray-100 hover:border-gray-300 shadow-sm'
        }`}
    >
      {/* Top bar */}
      <div className={`flex items-center justify-between px-3 py-1.5 rounded-t-xl border-b ${isSelected ? 'border-indigo-100 bg-indigo-50' : 'border-gray-100 bg-gray-50'}`}>
        <div className="flex items-center gap-2">
          {/* Drag handle */}
          <button
            {...attributes}
            {...listeners}
            onClick={e => e.stopPropagation()}
            className="text-gray-300 hover:text-gray-500 cursor-grab active:cursor-grabbing transition-colors"
          >
            <GripVertical size={16} />
          </button>
          <span className={`text-xs font-semibold px-2 py-0.5 rounded-full border ${meta.color}`}>
            {meta.label}
          </span>
        </div>

        {/* Delete */}
        <button
          onClick={e => { e.stopPropagation(); onRemove(block.id) }}
          className="opacity-0 group-hover:opacity-100 text-gray-300 hover:text-red-500 transition-all duration-200"
        >
          <Trash2 size={15} />
        </button>
      </div>

      {/* Block content */}
      <div className="px-5 py-3">
        {children}
      </div>
    </div>
  )
}