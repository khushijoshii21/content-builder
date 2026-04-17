import { Heading, AlignLeft, Image, FileText, Trash2 } from 'lucide-react'
import { BLOCK_TYPES, BLOCK_META } from '../utils/blockHelpers'

const ICON_MAP = {
  Heading,
  AlignLeft,
  Image,
  FileText,
}

const PALETTE_BLOCKS = [
  BLOCK_TYPES.HEADER,
  BLOCK_TYPES.TEXT,
  BLOCK_TYPES.IMAGE,
  BLOCK_TYPES.MARKDOWN,
]

export default function Palette({ onAdd, onClearAll, blockCount }) {
  return (
    <aside className="w-64 shrink-0 flex flex-col gap-4">
      <div>
        <h2 className="text-xs font-bold text-gray-400 uppercase tracking-widest mb-3">
          Content Blocks
        </h2>
        <div className="flex flex-col gap-2">
          {PALETTE_BLOCKS.map(type => {
            const meta = BLOCK_META[type]
            const Icon = ICON_MAP[meta.icon]
            return (
              <button
                key={type}
                onClick={() => onAdd(type)}
                className={`flex items-center gap-3 px-4 py-3 rounded-xl border-2 text-left transition-all duration-150 hover:scale-[1.02] active:scale-95 ${meta.color}`}
              >
                <Icon size={18} />
                <div>
                  <p className="text-sm font-semibold">{meta.label}</p>
                  <p className="text-xs opacity-70">{meta.description}</p>
                </div>
              </button>
            )
          })}
        </div>
      </div>

      {blockCount > 0 && (
        <button
          onClick={onClearAll}
          className="flex items-center justify-center gap-2 px-4 py-2.5 mt-auto rounded-xl border-2 border-red-100 bg-red-50 text-red-500 text-sm font-semibold hover:bg-red-100 transition-all"
        >
          <Trash2 size={15} />
          Clear All
        </button>
      )}
    </aside>
  )
}