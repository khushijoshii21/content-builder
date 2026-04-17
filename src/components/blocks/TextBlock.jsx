export default function TextBlock({ data }) {
  return (
    <div className="py-2">
      <p className="text-gray-700 text-base leading-relaxed whitespace-pre-wrap">
        {data.content || 'Empty text block.'}
      </p>
    </div>
  )
}