# Content Builder

A dynamic personal content page builder built with React + Vite + Tailwind CSS.

## Live Demo
https://content-builder-psi.vercel.app

## Features
- Drag and drop blocks to reorder them on the canvas
- 4 block types: Header, Text, Image, Markdown
- Click any block to edit its properties in the right panel
- All changes are auto-saved to localStorage
- Page state persists across browser refreshes

## Tech Stack
- React 18 + Vite
- Tailwind CSS v4
- @dnd-kit (drag and drop)
- react-markdown (markdown preview)
- lucide-react (icons)

## Getting Started

### Install dependencies
npm install

### Run dev server
npm run dev

### Build for production
npm run build

## Project Structure
src/
├── components/
│   ├── blocks/
│   │   ├── HeaderBlock.jsx     # Renders h1–h4 headings
│   │   ├── TextBlock.jsx       # Plain paragraph text
│   │   ├── ImageBlock.jsx      # Image with URL + caption
│   │   └── MarkdownBlock.jsx   # Live markdown preview
│   ├── Palette.jsx             # Left sidebar block picker
│   ├── Canvas.jsx              # Main droppable area
│   ├── BlockWrapper.jsx        # Drag handle + selection + delete
│   └── ConfigPanel.jsx         # Right sidebar block editor
├── hooks/
│   └── useBlocks.js            # All state + localStorage logic
├── utils/
│   └── blockHelpers.js         # Block types, defaults, factory fn
└── App.jsx                     # Root layout + DnD context

## State Management
All block state lives in the `useBlocks` custom hook using React's useState.
A useEffect watches the blocks array and syncs it to localStorage on every change.
On first load, state is initialized from localStorage if available.

## Persistence
Blocks are serialized as JSON and stored under the key `content-builder-blocks`
in localStorage. This means the full page layout, content, and configuration
survive browser refreshes and tab closes.

## UI/UX Decisions
- Three-panel layout: palette | canvas | config — mirrors professional design tools
- Blocks highlight with an indigo border when selected
- Drag handles are subtle but discoverable on hover
- Empty canvas shows a friendly placeholder
- Clear All button only appears when blocks exist
- Auto-save indicator in the header gives confidence to the user