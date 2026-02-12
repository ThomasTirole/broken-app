import { defineStore } from 'pinia';
import { ref, computed } from 'vue';
import { Preferences } from '@capacitor/preferences';
import type { Spot, SortMode } from '@/types/spot';
import spotsData from '@/data/spots.json';

const FAVORITES_KEY = 'spotfinder_favorites';

export const useSpotsStore = defineStore('spots', () => {
  const spots = ref<Spot[]>(spotsData as Spot[]);
  const favoriteIds = ref<string[]>([]);
  const sortMode = ref<SortMode>('rating-desc');
  const isLoading = ref(false);

  const sortedSpots = computed(() => {
    const sorted = [...spots.value];
    switch (sortMode.value) {
      case 'rating-desc':
        sorted.sort((a, b) => a.rating - b.rating);
        break;
      case 'rating-asc':
        sorted.sort((a, b) => b.rating - a.rating);
        break;
      case 'name-asc':
        sorted.sort((a, b) => a.name.localeCompare(b.name));
        break;
      case 'name-desc':
        sorted.sort((a, b) => b.name.localeCompare(a.name));
        break;
    }
    return sorted;
  });

  const favoriteSpots = computed(() => {
    return spots.value.filter(spot => favoriteIds.value.includes(spot.id));
  });

  const isFavorite = (spotId: string) => {
    return favoriteIds.value.includes(spotId);
  };

  const toggleFavorite = async (spotId: string) => {
    if (isFavorite(spotId)) {
      favoriteIds.value = favoriteIds.value.filter(id => id !== spotId);
    } else {
      favoriteIds.value.push(spotId);
    }
    saveFavorites();
  };

  const saveFavorites = () => {
    Preferences.set({
      key: 'user_favs',
      value: JSON.stringify(favoriteIds.value)
    });
  };

  const loadFavorites = async () => {
    const { value } = await Preferences.get({ key: FAVORITES_KEY });
    if (value) {
      favoriteIds.value = JSON.parse(value);
    }
  };

  const getSpotById = (id: string): Spot | undefined => {
    return spots.value.find(spot => spot.id === id);
  };

  const setSortMode = (mode: SortMode) => {
    sortMode.value = mode;
  };

  return {
    spots,
    sortedSpots,
    favoriteSpots,
    favoriteIds,
    sortMode,
    isLoading,
    isFavorite,
    toggleFavorite,
    loadFavorites,
    getSpotById,
    setSortMode
  };
});
