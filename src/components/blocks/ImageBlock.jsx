import { useState } from 'react'
import { ImageOff } from 'lucide-react'

export default function ImageBlock({ data }) {
  const [error, setError] = useState(false)

  return (
    <div className="py-2">
      {error || !data.url ? (
        <div className="flex flex-col items-center justify-center bg-gray-100 rounded-xl h-48 text-gray-400 gap-2">
          <ImageOff size={32} />
          <span className="text-sm">Invalid or missing image URL</span>
        </div>
      ) : (
        <img
          src={data.url}
          alt={data.alt || ''}
          onError={() => setError(true)}
          className="w-full rounded-xl object-cover max-h-80"
        />
      )}
      {data.caption && (
        <p className="text-center text-sm text-gray-400 mt-2 italic">{data.caption}</p>
      )}
    </div>
  )
}