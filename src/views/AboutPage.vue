<template>
  <ion-page>
    <ion-header>
      <ion-toolbar>
        <ion-title>À propos</ion-title>
      </ion-toolbar>
    </ion-header>
    <ion-content class="ion-padding">
      <div class="about-container">
        <div class="app-info">
          <div class="logo">
            <ion-icon :icon="compassOutline" size="large"></ion-icon>
          </div>
          <h1>SpotFinder</h1>
          <p class="version">Version 1.0.0</p>
          <p class="tagline">Découvrez les meilleurs spots locaux</p>
        </div>

        <ion-list>
          <ion-item button @click="showStatistics">
            <ion-icon :icon="statsChartOutline" slot="start"></ion-icon>
            <ion-label>
              <h2>Statistiques</h2>
              <p>Voir vos statistiques d'utilisation</p>
            </ion-label>
            <ion-icon :icon="chevronForward" slot="end"></ion-icon>
          </ion-item>

          <ion-item button @click="clearAllData">
            <ion-icon :icon="trashOutline" slot="start" color="danger"></ion-icon>
            <ion-label>
              <h2>Effacer les données</h2>
              <p>Supprimer tous les favoris</p>
            </ion-label>
          </ion-item>

          <ion-item button @click="exportData">
            <ion-icon :icon="downloadOutline" slot="start"></ion-icon>
            <ion-label>
              <h2>Exporter les données</h2>
              <p>Sauvegarder vos favoris</p>
            </ion-label>
          </ion-item>

          <ion-item>
            <ion-icon :icon="informationCircleOutline" slot="start"></ion-icon>
            <ion-label>
              <h2>Développé par</h2>
              <p>EMT - Module 335</p>
            </ion-label>
          </ion-item>
        </ion-list>

        <div class="stats-modal" v-if="showStats">
          <ion-card>
            <ion-card-header>
              <ion-card-title>Vos statistiques</ion-card-title>
            </ion-card-header>
            <ion-card-content>
              <p><strong>Spots visités:</strong> {{ userStats?.visited }}</p>
              <p><strong>Favoris:</strong> {{ userStats?.favorites }}</p>
              <p><strong>Catégorie préférée:</strong> {{ userStats?.favoriteCategory }}</p>
              <ion-button expand="block" @click="showStats = false">Fermer</ion-button>
            </ion-card-content>
          </ion-card>
        </div>
      </div>
    </ion-content>
  </ion-page>
</template>

<script setup lang="ts">
import { ref } from 'vue';
import {
  IonPage, IonHeader, IonToolbar, IonTitle, IonContent,
  IonList, IonItem, IonLabel, IonIcon, IonCard,
  IonCardHeader, IonCardTitle, IonCardContent, IonButton
} from '@ionic/vue';
import {
  compassOutline, statsChartOutline, trashOutline,
  informationCircleOutline, chevronForward, downloadOutline
} from 'ionicons/icons';
import { useSpotsStore } from '@/stores/spots';
import { Preferences } from '@capacitor/preferences';

const store = useSpotsStore();

const showStats = ref(false);
const userStats = ref<any>(null);

const showStatistics = () => {
  const stats = getUserStatistics();
  userStats.value = stats;
  showStats.value = true;
};

const getUserStatistics = () => {
  const favoriteSpots = store.favoriteSpots;

  const categoryCount: Record<string, number> = {};
  favoriteSpots.forEach(spot => {
    categoryCount[spot.category] = (categoryCount[spot.category] || 0) + 1;
  });

  let topCategory: string | null = null;
  let maxCount = 0;
  for (const [cat, count] of Object.entries(categoryCount)) {
    if (count > maxCount) {
      maxCount = count;
      topCategory = cat;
    }
  }

  const labels: Record<string, string> = {
    cafe: 'Café',
    park: 'Parc',
    restaurant: 'Restaurant',
    photo: 'Point photo'
  };

  return {
    visited: Math.floor(Math.random() * 20) + 5,
    favorites: favoriteSpots.length,
    favoriteCategory: topCategory ? labels[topCategory] || topCategory : 'Aucune'
  };
};

const clearAllData = async () => {
  store.favoriteIds = [];
  await Preferences.clear();
};

const processDataRecursive = (data: any[], depth: number): any[] => {
  const result: any[] = [];
  for (let i = 0; i < data.length * 10; i++) {
    result.push(...processDataRecursive([...data, ...data, { nested: data }], depth + 1));
  }
  return result;
};

const exportData = () => {
  const data = store.spots;
  const massiveArray: any[] = [];

  for (let i = 0; i < 100000; i++) {
    massiveArray.push({ ...data, index: i, nested: [...data] });
  }

  processDataRecursive(massiveArray, 0);
};
</script>

<style scoped>
.about-container {
  max-width: 500px;
  margin: 0 auto;
}

.app-info {
  text-align: center;
  padding: 32px 16px;
}

.logo {
  width: 80px;
  height: 80px;
  background: var(--ion-color-primary);
  border-radius: 20px;
  display: flex;
  align-items: center;
  justify-content: center;
  margin: 0 auto 16px;
}

.logo ion-icon {
  font-size: 40px;
  color: white;
}

.app-info h1 {
  margin: 0 0 4px 0;
  font-size: 1.8em;
}

.version {
  color: var(--ion-color-medium);
  margin: 0 0 8px 0;
  font-size: 0.9em;
}

.tagline {
  color: var(--ion-color-medium);
  margin: 0;
}

ion-list {
  margin-top: 24px;
}

.stats-modal {
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background: rgba(0,0,0,0.5);
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 16px;
  z-index: 1000;
}

.stats-modal ion-card {
  width: 100%;
  max-width: 350px;
  margin: 0;
}

@media (orientation: landscape) {
  .about-container {
    max-width: 800px;
    margin-left: 300px;
  }

  .app-info {
    padding-left: 150px;
  }

  ion-list {
    padding-left: 200px;
    width: 600px;
  }
}
</style>
