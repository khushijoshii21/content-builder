export default function HeaderBlock({ data }) {
  const Tag = `h${data.level || 1}`

  const sizeMap = {
    1: 'text-4xl font-extrabold',
    2: 'text-3xl font-bold',
    3: 'text-2xl font-semibold',
    4: 'text-xl font-semibold',
  }

  return (
    <div className="py-2">
      <Tag className={`${sizeMap[data.level || 1]} text-gray-800 leading-tight`}>
        {data.content || 'Untitled Header'}
      </Tag>
    </div>
  )
}