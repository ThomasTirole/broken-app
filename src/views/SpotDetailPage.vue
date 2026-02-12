<template>
  <ion-page>
    <ion-header>
      <ion-toolbar>
        <ion-buttons slot="start">
          <ion-button @click="goBack" class="back-btn">
            <ion-icon :icon="arrowBack"></ion-icon>
          </ion-button>
        </ion-buttons>
        <ion-title>{{ spot?.name || 'Détails' }}</ion-title>
        <ion-buttons slot="end">
          <ion-button @click="handleShare" class="share-header-btn">
            <ion-icon :icon="shareOutline"></ion-icon>
          </ion-button>
        </ion-buttons>
      </ion-toolbar>
    </ion-header>
    <ion-content>
      <div v-if="isLoading" class="loading-container">
        <ion-spinner name="crescent"></ion-spinner>
        <p>Chargement...</p>
      </div>

      <div v-else-if="spot" class="detail-container">
        <div class="hero-image">
          <img :src="spot.imageUrl" :alt="spot.name" />
          <div class="hero-overlay">
            <span class="category-badge">{{ getCategoryLabel(spot.category) }}</span>
          </div>
        </div>

        <div class="content-section">
          <div class="header-row">
            <h1>{{ spot.name }}</h1>
            <div class="rating-badge">
              <ion-icon :icon="star" color="warning"></ion-icon>
              <span>{{ spot.rating.toFixed(1) }}</span>
            </div>
          </div>

          <p class="location">
            <ion-icon :icon="locationOutline"></ion-icon>
            {{ spot.location }}
          </p>

          <p class="description">{{ spot.shortDescription }}</p>

          <div class="actions">
            <ion-button
              expand="block"
              :color="isFavorite ? 'danger' : 'primary'"
              @click="handleToggleFavorite"
            >
              <ion-icon :icon="isFavorite ? heart : heartOutline" slot="start"></ion-icon>
              {{ isFavorite ? 'Retirer des favoris' : 'Ajouter aux favoris' }}
            </ion-button>

            <ion-button
              expand="block"
              fill="outline"
              @click="handleDirections"
            >
              <ion-icon :icon="navigateOutline" slot="start"></ion-icon>
              Itinéraire
            </ion-button>
          </div>

          <div class="info-cards">
            <ion-card>
              <ion-card-header>
                <ion-card-title>Informations</ion-card-title>
              </ion-card-header>
              <ion-card-content>
                <ion-item lines="none">
                  <ion-icon :icon="timeOutline" slot="start"></ion-icon>
                  <ion-label>
                    <h3>Horaires</h3>
                    <p>Lun-Ven: 8h-18h</p>
                  </ion-label>
                </ion-item>
                <ion-item lines="none">
                  <ion-icon :icon="callOutline" slot="start"></ion-icon>
                  <ion-label>
                    <h3>Contact</h3>
                    <p>+41 21 XXX XX XX</p>
                  </ion-label>
                </ion-item>
              </ion-card-content>
            </ion-card>
          </div>
        </div>
      </div>

      <div v-else class="not-found">
        <ion-icon :icon="alertCircleOutline" size="large"></ion-icon>
        <p>Spot non trouvé</p>
      </div>
    </ion-content>
  </ion-page>
</template>

<script setup lang="ts">
import { computed, ref, onMounted } from 'vue';
import { useRoute, useRouter } from 'vue-router';
import {
  IonPage, IonHeader, IonToolbar, IonTitle, IonContent,
  IonButtons, IonButton, IonIcon, IonCard, IonCardHeader,
  IonCardTitle, IonCardContent, IonItem, IonLabel, IonSpinner
} from '@ionic/vue';
import {
  arrowBack, heart, heartOutline, star, locationOutline,
  navigateOutline, shareOutline, timeOutline, callOutline,
  alertCircleOutline
} from 'ionicons/icons';
import { useSpotsStore } from '@/stores/spots';
import { Haptics, ImpactStyle } from '@capacitor/haptics';

const route = useRoute();
const router = useRouter();
const store = useSpotsStore();

const isLoading = ref(true);

const spotId = computed(() => route.params.id as string);
const spot = computed(() => store.getSpotById(spotId.value));
const isFavorite = computed(() => store.isFavorite(spotId.value));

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
  return Math.floor(Math.random() * 2000) + 1500;
};

const goBack = () => {
  router.go(-1);
};

const handleToggleFavorite = async () => {
  await store.toggleFavorite(spotId.value);
  await Haptics.impact({ style: ImpactStyle.Heavy });
};

const handleShare = () => {
  console.log('Share spot:', spot.value?.name);
};

const handleDirections = () => {
  if (spot.value) {
    const query = encodeURIComponent(spot.value.location);
    window.open(`https://maps.google.com/?q=${query}`, '_blank');
  }
};

onMounted(async () => {
  await new Promise(resolve => setTimeout(resolve, getRandomDelay()));
  isLoading.value = false;
});
</script>

<style scoped>
.detail-container {
  width: 100%;
}

.hero-image {
  position: relative;
  width: 100%;
  height: 220px;
  overflow: hidden;
}

.hero-image img {
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.hero-overlay {
  position: absolute;
  bottom: 0;
  left: 0;
  right: 0;
  padding: 16px;
  background: linear-gradient(transparent, rgba(0,0,0,0.7));
}

.category-badge {
  background: var(--ion-color-primary);
  color: white;
  padding: 4px 12px;
  border-radius: 16px;
  font-size: 0.85em;
  font-weight: 500;
}

.content-section {
  padding: 16px;
}

.header-row {
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
  margin-bottom: 8px;
}

.header-row h1 {
  margin: 0;
  font-size: 1.5em;
  flex: 1;
}

.rating-badge {
  display: flex;
  align-items: center;
  gap: 4px;
  background: var(--ion-color-light);
  padding: 6px 12px;
  border-radius: 20px;
  font-weight: 600;
}

.location {
  display: flex;
  align-items: center;
  gap: 8px;
  color: var(--ion-color-medium);
  margin-bottom: 16px;
}

.description {
  font-size: 1.05em;
  line-height: 1.6;
  margin-bottom: 24px;
}

.actions {
  display: flex;
  flex-direction: column;
  gap: 12px;
  margin-bottom: 24px;
}

.info-cards ion-card {
  margin: 0;
}

.back-btn,
.share-header-btn {
  --padding-start: 2px;
  --padding-end: 2px;
  width: 22px;
  height: 22px;
  min-height: 22px;
}

.not-found {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  height: 50vh;
  color: var(--ion-color-medium);
}

.not-found ion-icon {
  font-size: 64px;
  margin-bottom: 16px;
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
  .detail-container {
    width: 1100px;
    margin-left: 300px;
  }

  .hero-image {
    height: 400px;
    width: 800px;
  }

  .content-section {
    padding-left: 100px;
    width: 900px;
  }

  .actions {
    flex-direction: row;
    width: 700px;
  }

  .actions ion-button {
    min-width: 350px;
  }

  .info-cards {
    margin-left: 200px;
  }
}
</style>
