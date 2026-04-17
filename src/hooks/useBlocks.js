import { useState, useEffect } from 'react'
import { createBlock } from '../utils/blockHelpers'

const STORAGE_KEY = 'content-builder-blocks'

export function useBlocks() {
  const [blocks, setBlocks] = useState(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY)
      return saved ? JSON.parse(saved) : []
    } catch {
      return []
    }
  })

  const [selectedId, setSelectedId] = useState(null)

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(blocks))
  }, [blocks])

  function addBlock(type) {
    const newBlock = createBlock(type)
    setBlocks(prev => [...prev, newBlock])
    setSelectedId(newBlock.id)
  }

  function removeBlock(id) {
    setBlocks(prev => prev.filter(b => b.id !== id))
    setSelectedId(prev => (prev === id ? null : prev))
  }

  function updateBlock(id, newData) {
    setBlocks(prev =>
      prev.map(b => (b.id === id ? { ...b, data: { ...b.data, ...newData } } : b))
    )
  }

  function reorderBlocks(newOrder) {
    setBlocks(newOrder)
  }

  function clearAll() {
    setBlocks([])
    setSelectedId(null)
    localStorage.removeItem(STORAGE_KEY)
  }

  const selectedBlock = blocks.find(b => b.id === selectedId) || null

  return {
    blocks,
    selectedId,
    selectedBlock,
    setSelectedId,
    addBlock,
    removeBlock,
    updateBlock,
    reorderBlocks,
    clearAll,
  }
}