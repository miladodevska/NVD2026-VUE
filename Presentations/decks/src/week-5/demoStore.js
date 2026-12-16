// The course's own shelf store, on a private Pinia, filled with a few starter books
import { createPinia } from 'pinia'
import { useShelfStore } from '@/stores/shelf'
import { books, resetStorage } from '../engine/bn'

export function demoShelf(count = 3) {
  resetStorage()
  const pinia = createPinia()
  const shelf = useShelfStore(pinia)
  shelf.books = structuredClone(books.slice(0, count))
  return { pinia, shelf }
}
