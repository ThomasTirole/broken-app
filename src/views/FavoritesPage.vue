<template>
  <ion-page>
    <ion-header>
      <ion-toolbar>
        <ion-title>Mes Favoris</ion-title>
      </ion-toolbar>
    </ion-header>
    <ion-content>
      <div v-if="favoriteSpots.length === 0" class="empty-state">
        <ion-icon :icon="heartOutline" size="large"></ion-icon>
        <h2>Aucun favori</h2>
        <p>Ajoutez des spots à vos favoris pour les retrouver ici.</p>
      </div>

      <ion-list v-else class="favorites-list">
        <ion-item-sliding v-for="spot in favoriteSpots" :key="spot.id">
          <ion-item button @click="openSpotDetail(spot.id)" class="fav-item">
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
          </ion-item>
          <ion-item-options side="end">
            <ion-item-option color="danger" @click="removeFavorite(spot.id)">
              <ion-icon :icon="trash" slot="icon-only"></ion-icon>
            </ion-item-option>
          </ion-item-options>
        </ion-item-sliding>
      </ion-list>
    </ion-content>
  </ion-page>
</template>

<script setup lang="ts">
import { computed } from 'vue';
import { useRouter } from 'vue-router';
import {
  IonPage, IonHeader, IonToolbar, IonTitle, IonContent,
  IonList, IonItem, IonLabel, IonThumbnail, IonIcon,
  IonItemSliding, IonItemOptions, IonItemOption
} from '@ionic/vue';
import { heartOutline, star, trash } from 'ionicons/icons';
import { useSpotsStore } from '@/stores/spots';

const router = useRouter();
const store = useSpotsStore();

const favoriteSpots = computed(() => store.favoriteSpots);

const getCategoryLabel = (category: string) => {
  const labels: Record<string, string> = {
    cafe: 'Café',
    park: 'Parc',
    restaurant: 'Restaurant',
    photo: 'Point photo'
  };
  return labels[category] || category;
};

const openSpotDetail = (spotId: string) => {
  router.push(`/tabs/favorites/${spotId}`);
};

const removeFavorite = async (spotId: string) => {
  await store.toggleFavorite(spotId);
};
</script>

<style scoped>
.favorites-list {
  padding: 0;
}

.fav-item {
  --padding-start: 12px;
}

.empty-state {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  height: 60vh;
  text-align: center;
  padding: 32px;
  color: var(--ion-color-medium);
}

.empty-state ion-icon {
  font-size: 80px;
  margin-bottom: 16px;
  opacity: 0.5;
}

.empty-state h2 {
  margin: 0 0 8px 0;
  color: var(--ion-text-color);
}

.empty-state p {
  margin: 0;
  max-width: 250px;
}

ion-item ion-thumbnail {
  --size: 70px;
  margin-right: 12px;
}

ion-item ion-thumbnail img {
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

@media (orientation: landscape) {
  .favorites-list {
    width: 1100px;
    margin-left: 0;
    padding-left: 350px;
  }

  .fav-item {
    min-width: 850px;
    --padding-start: 80px;
  }

  .fav-item ion-thumbnail {
    --size: 120px;
    margin-right: 50px;
  }

  .empty-state {
    margin-left: 400px;
  }
}
</style>
