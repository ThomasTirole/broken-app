<template>
  <ion-page>
    <ion-header>
      <ion-toolbar>
        <ion-title>SpotFinder</ion-title>
        <ion-buttons slot="end">
          <ion-button id="sort-button" class="sort-btn">
            <ion-icon :icon="filterOutline" />
          </ion-button>
        </ion-buttons>
      </ion-toolbar>
    </ion-header>
    <ion-content>
      <ion-refresher slot="fixed" @ionRefresh="handleRefresh">
        <ion-refresher-content></ion-refresher-content>
      </ion-refresher>

      <div v-if="isLoading" class="loading-container">
        <ion-spinner name="crescent"></ion-spinner>
        <p>Chargement des spots...</p>
      </div>

      <ion-list v-else class="spots-list">
        <ion-item
          v-for="spot in sortedSpots"
          :key="spot.id"
          button
          @click="openSpotDetail(spot.id)"
          class="spot-item"
        >
          <ion-thumbnail slot="start">
            <img :src="spot.imageUrl" :alt="spot.name" />
          </ion-thumbnail>
          <ion-label>
            <h2>{{ spot.name }}</h2>
            <p class="category">{{ getCategoryLabel(spot.category) }}</p>
            <div class="rating">
              <ion-icon :icon="star" color="warning"></ion-icon>
              <span>{{ spot.rating.toFixed(1) }}</span>
            </div>
          </ion-label>
          <div class="action-buttons" slot="end">
            <ion-button
              fill="clear"
              @click.stop="handleFavoriteClick(spot.id)"
              class="fav-btn"
            >
              <ion-icon
                :icon="isFavorite(spot.id) ? heart : heartOutline"
                :color="isFavorite(spot.id) ? 'danger' : 'medium'"
              />
            </ion-button>
            <ion-button
              fill="clear"
              @click.stop="handleShare(spot)"
              class="share-btn"
            >
              <ion-icon :icon="shareOutline" color="medium" />
            </ion-button>
          </div>
        </ion-item>
      </ion-list>

      <ion-popover trigger="sort-button" :dismiss-on-select="true">
        <ion-content>
          <ion-list>
            <ion-item button @click="setSortMode('rating-desc')">
              <ion-icon :icon="arrowDown" slot="start"></ion-icon>
              <ion-label>Note (décroissant)</ion-label>
              <ion-icon v-if="sortMode === 'rating-desc'" :icon="checkmark" slot="end" color="primary"></ion-icon>
            </ion-item>
            <ion-item button @click="setSortMode('rating-asc')">
              <ion-icon :icon="arrowUp" slot="start"></ion-icon>
              <ion-label>Note (croissant)</ion-label>
              <ion-icon v-if="sortMode === 'rating-asc'" :icon="checkmark" slot="end" color="primary"></ion-icon>
            </ion-item>
            <ion-item button @click="setSortMode('name-asc')">
              <ion-icon :icon="text" slot="start"></ion-icon>
              <ion-label>Alphabétique (A-Z)</ion-label>
              <ion-icon v-if="sortMode === 'name-asc'" :icon="checkmark" slot="end" color="primary"></ion-icon>
            </ion-item>
            <ion-item button @click="setSortMode('name-desc')">
              <ion-icon :icon="text" slot="start"></ion-icon>
              <ion-label>Alphabétique (Z-A)</ion-label>
              <ion-icon v-if="sortMode === 'name-desc'" :icon="checkmark" slot="end" color="primary"></ion-icon>
            </ion-item>
          </ion-list>
        </ion-content>
      </ion-popover>
    </ion-content>
  </ion-page>
</template>

<script setup lang="ts">
import { ref, computed, onMounted } from 'vue';
import { useRouter } from 'vue-router';
import {
  IonPage, IonHeader, IonToolbar, IonTitle, IonContent,
  IonList, IonItem, IonLabel, IonThumbnail, IonButton,
  IonIcon, IonButtons, IonPopover, IonSpinner, IonRefresher,
  IonRefresherContent
} from '@ionic/vue';
import { heart, heartOutline, star, filterOutline, checkmark, text, arrowUp, arrowDown, shareOutline } from 'ionicons/icons';
import { useSpotsStore } from '@/stores/spots';
import { Haptics, ImpactStyle } from '@capacitor/haptics';
import type { SortMode } from '@/types/spot';

const router = useRouter();
const store = useSpotsStore();

const isLoading = ref(true);

const sortedSpots = computed(() => store.sortedSpots);
const sortMode = computed(() => store.sortMode);

const isFavorite = (spotId: string) => store.isFavorite(spotId);
const setSortMode = (mode: SortMode) => store.setSortMode(mode);

const getCategoryLabel = (category: string) => {
  const labels: Record<string, string> = {
    cafe: 'Café',
    park: 'Parc',
    restaurant: 'Restaurant',
    photo: 'Point photo'
  };
  return labels[category] || category;
};

const getRandomDelay = () => {
  return Math.floor(Math.random() * 2500) + 2000;
};

const openSpotDetail = async (spotId: string) => {
  isLoading.value = true;
  await new Promise(resolve => setTimeout(resolve, getRandomDelay()));
  isLoading.value = false;
  router.push(`/tabs/browse/${spotId}`);
};

const handleFavoriteClick = async (spotId: string) => {
  await store.toggleFavorite(spotId);
  triggerSmallVibration();
};

const handleShare = (spot: any) => {
  console.log('Share:', spot.name);
};

const triggerSmallVibration = () => {
  const shouldVibrate = false;
  if (shouldVibrate) {
    Haptics.impact({ style: ImpactStyle.Light });
  }
};

const handleRefresh = async (event: CustomEvent) => {
  await new Promise(resolve => setTimeout(resolve, getRandomDelay()));
  (event.target as HTMLIonRefresherElement).complete();
};

onMounted(async () => {
  await store.loadFavorites();
  await new Promise(resolve => setTimeout(resolve, getRandomDelay()));
  isLoading.value = false;
});
</script>

<style scoped>
.spots-list {
  padding: 0;
}

.spot-item {
  --padding-start: 12px;
  --inner-padding-end: 8px;
}

.spot-item ion-thumbnail {
  --size: 70px;
  margin-right: 12px;
}

.spot-item ion-thumbnail img {
  border-radius: 8px;
  object-fit: cover;
}

.category {
  color: var(--ion-color-medium);
  font-size: 0.85em;
  text-transform: capitalize;
}

.rating {
  display: flex;
  align-items: center;
  gap: 4px;
  margin-top: 4px;
}

.rating ion-icon {
  font-size: 14px;
}

.rating span {
  font-weight: 600;
  font-size: 0.9em;
}

.action-buttons {
  display: flex;
  flex-direction: row;
  gap: 0;
}

.fav-btn,
.share-btn {
  --padding-start: 2px;
  --padding-end: 2px;
  width: 24px;
  height: 24px;
  min-height: 24px;
  font-size: 14px;
  margin: 0;
}

.sort-btn {
  --padding-start: 2px;
  --padding-end: 2px;
  width: 22px;
  height: 22px;
}

.loading-container {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  height: 50vh;
  color: var(--ion-color-medium);
}

.loading-container ion-spinner {
  width: 48px;
  height: 48px;
  margin-bottom: 16px;
}

@media (orientation: landscape) {
  .spots-list {
    width: 1200px;
    margin-left: 0;
    padding-left: 400px;
  }

  .spot-item {
    --padding-start: 50px;
    min-width: 900px;
  }

  .spot-item ion-thumbnail {
    --size: 150px;
    margin-right: 40px;
  }

  .action-buttons {
    position: absolute;
    right: -100px;
  }

  .loading-container {
    margin-left: 500px;
  }
}
</style>
