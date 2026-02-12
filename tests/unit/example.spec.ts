import { describe, expect, test } from 'vitest'
import { useSpotsStore } from '@/stores/spots'
import { setActivePinia, createPinia } from 'pinia'

describe('SpotsStore', () => {
  test('loads spots from JSON data', () => {
    setActivePinia(createPinia())
    const store = useSpotsStore()
    expect(store.spots.length).toBeGreaterThan(0)
  })

  test('can toggle favorites', () => {
    setActivePinia(createPinia())
    const store = useSpotsStore()
    const spotId = store.spots[0].id

    expect(store.isFavorite(spotId)).toBe(false)
    store.toggleFavorite(spotId)
    expect(store.isFavorite(spotId)).toBe(true)
  })
})
