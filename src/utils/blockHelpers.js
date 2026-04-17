export const BLOCK_TYPES = {
  HEADER: 'header',
  TEXT: 'text',
  IMAGE: 'image',
  MARKDOWN: 'markdown',
}

export const DEFAULT_BLOCK_DATA = {
  [BLOCK_TYPES.HEADER]: {
    content: 'My Heading',
    level: 1,
  },
  [BLOCK_TYPES.TEXT]: {
    content: 'Start typing your text here...',
  },
  [BLOCK_TYPES.IMAGE]: {
    url: 'https://placehold.co/600x300',
    alt: 'My Image',
    caption: '',
  },
  [BLOCK_TYPES.MARKDOWN]: {
    content: '## Hello\n\nWrite some **markdown** here!',
  },
}

export const BLOCK_META = {
  [BLOCK_TYPES.HEADER]: {
    label: 'Header',
    icon: 'Heading',
    description: 'A title or section heading',
    color: 'bg-purple-100 text-purple-700 border-purple-200',
    dotColor: 'bg-purple-500',
  },
  [BLOCK_TYPES.TEXT]: {
    label: 'Text',
    icon: 'AlignLeft',
    description: 'A rich paragraph block',
    color: 'bg-blue-100 text-blue-700 border-blue-200',
    dotColor: 'bg-blue-500',
  },
  [BLOCK_TYPES.IMAGE]: {
    label: 'Image',
    icon: 'Image',
    description: 'Display an image by URL',
    color: 'bg-green-100 text-green-700 border-green-200',
    dotColor: 'bg-green-500',
  },
  [BLOCK_TYPES.MARKDOWN]: {
    label: 'Markdown',
    icon: 'FileText',
    description: 'Write and preview markdown',
    color: 'bg-orange-100 text-orange-700 border-orange-200',
    dotColor: 'bg-orange-500',
  },
}

export function createBlock(type) {
  return {
    id: `block-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
    type,
    data: { ...DEFAULT_BLOCK_DATA[type] },
  }
}