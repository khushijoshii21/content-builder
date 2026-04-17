import { Settings2 } from 'lucide-react'
import { BLOCK_META, BLOCK_TYPES } from '../utils/blockHelpers'

export default function ConfigPanel({ block, onUpdate }) {
  if (!block) {
    return (
      <aside className="w-64 shrink-0">
        <h2 className="text-xs font-bold text-gray-400 uppercase tracking-widest mb-3">
          Properties
        </h2>
        <div className="flex flex-col items-center justify-center text-center py-16 border-2 border-dashed border-gray-200 rounded-2xl bg-gray-50">
          <Settings2 size={28} className="text-gray-300 mb-2" />
          <p className="text-gray-400 text-sm font-medium">Select a block<br />to edit its properties</p>
        </div>
      </aside>
    )
  }

  const meta = BLOCK_META[block.type]
  const { data } = block

  return (
    <aside className="w-64 shrink-0">
      <h2 className="text-xs font-bold text-gray-400 uppercase tracking-widest mb-3">
        Properties
      </h2>
      <div className="bg-white border border-gray-100 rounded-2xl shadow-sm p-4 flex flex-col gap-4">
        <div className={`text-xs font-bold px-3 py-1.5 rounded-full border w-fit ${meta.color}`}>
          {meta.label} Block
        </div>

        {/* HEADER CONFIG */}
        {block.type === BLOCK_TYPES.HEADER && (
          <>
            <Field label="Heading Text">
              <input
                className="input"
                value={data.content}
                onChange={e => onUpdate({ content: e.target.value })}
                placeholder="Enter heading..."
              />
            </Field>
            <Field label="Heading Level">
              <select
                className="input"
                value={data.level}
                onChange={e => onUpdate({ level: Number(e.target.value) })}
              >
                {[1, 2, 3, 4].map(l => (
                  <option key={l} value={l}>H{l}</option>
                ))}
              </select>
            </Field>
          </>
        )}

        {/* TEXT CONFIG */}
        {block.type === BLOCK_TYPES.TEXT && (
          <Field label="Content">
            <textarea
              className="input min-h-[120px] resize-y"
              value={data.content}
              onChange={e => onUpdate({ content: e.target.value })}
              placeholder="Enter text..."
            />
          </Field>
        )}

        {/* IMAGE CONFIG */}
        {block.type === BLOCK_TYPES.IMAGE && (
          <>
            <Field label="Image URL">
              <input
                className="input"
                value={data.url}
                onChange={e => onUpdate({ url: e.target.value })}
                placeholder="https://..."
              />
            </Field>
            <Field label="Alt Text">
              <input
                className="input"
                value={data.alt}
                onChange={e => onUpdate({ alt: e.target.value })}
                placeholder="Describe the image"
              />
            </Field>
            <Field label="Caption (optional)">
              <input
                className="input"
                value={data.caption}
                onChange={e => onUpdate({ caption: e.target.value })}
                placeholder="Image caption..."
              />
            </Field>
          </>
        )}

        {/* MARKDOWN CONFIG */}
        {block.type === BLOCK_TYPES.MARKDOWN && (
          <Field label="Markdown Content">
            <textarea
              className="input min-h-[160px] resize-y font-mono text-xs"
              value={data.content}
              onChange={e => onUpdate({ content: e.target.value })}
              placeholder="Write markdown..."
            />
          </Field>
        )}
      </div>
    </aside>
  )
}

function Field({ label, children }) {
  return (
    <div className="flex flex-col gap-1.5">
      <label className="text-xs font-semibold text-gray-500">{label}</label>
      {children}
    </div>
  )
}