import ReactMarkdown from 'react-markdown'

export default function MarkdownBlock({ data }) {
  return (
    <div className="py-2 prose prose-sm max-w-none text-gray-700">
      <ReactMarkdown>{data.content || ''}</ReactMarkdown>
    </div>
  )
}