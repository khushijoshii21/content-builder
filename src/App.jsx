import { DndContext, closestCenter, PointerSensor, useSensor, useSensors } from '@dnd-kit/core'
import { arrayMove } from '@dnd-kit/sortable'
import { useBlocks } from './hooks/useBlocks'
import Palette from './components/Palette'
import Canvas from './components/Canvas'
import ConfigPanel from './components/ConfigPanel'

export default function App() {
  const {
    blocks,
    selectedId,
    selectedBlock,
    setSelectedId,
    addBlock,
    removeBlock,
    updateBlock,
    reorderBlocks,
    clearAll,
  } = useBlocks()

  const sensors = useSensors(
    useSensor(PointerSensor, {
      activationConstraint: { distance: 5 },
    })
  )

  function handleDragEnd(event) {
    const { active, over } = event
    if (!over || active.id === over.id) return
    const oldIndex = blocks.findIndex(b => b.id === active.id)
    const newIndex = blocks.findIndex(b => b.id === over.id)
    reorderBlocks(arrayMove(blocks, oldIndex, newIndex))
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-indigo-50 to-purple-50">
      {/* Header */}
      <header className="bg-white/80 backdrop-blur border-b border-gray-100 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-xl bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center">
              <span className="text-white text-xs font-black">CB</span>
            </div>
            <div>
              <h1 className="text-base font-black text-gray-800 leading-none">Content Builder</h1>
              <p className="text-xs text-gray-400 mt-0.5">Drag, drop & customize your page</p>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <span className="text-xs text-gray-400 bg-gray-100 px-3 py-1.5 rounded-full font-medium">
              {blocks.length} block{blocks.length !== 1 ? 's' : ''}
            </span>
            <span className="text-xs text-green-600 bg-green-50 border border-green-100 px-3 py-1.5 rounded-full font-semibold">
              ✓ Auto-saved
            </span>
          </div>
        </div>
      </header>

      {/* Main Layout */}
      <div className="max-w-7xl mx-auto px-6 py-8 flex gap-6 items-start">
        {/* Left: Palette */}
        <Palette
          onAdd={addBlock}
          onClearAll={clearAll}
          blockCount={blocks.length}
        />

        {/* Center: Canvas */}
        <DndContext
          sensors={sensors}
          collisionDetection={closestCenter}
          onDragEnd={handleDragEnd}
        >
          <Canvas
            blocks={blocks}
            selectedId={selectedId}
            onSelect={setSelectedId}
            onRemove={removeBlock}
          />
        </DndContext>

        {/* Right: Config Panel */}
        <ConfigPanel
          block={selectedBlock}
          onUpdate={(newData) => updateBlock(selectedId, newData)}
        />
      </div>
    </div>
  )
}