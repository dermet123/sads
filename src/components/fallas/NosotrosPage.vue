<template>
  <div class="about-us-container">
    <!-- Hero Section -->
    <div class="hero-section">
      <div class="hero-content">
        <q-img :src="LogAr" class="hero-image" :ratio="16 / 9" />
        <div class="hero-overlay">
          <div class="hero-text">
            <h1 class="hero-title">Nuestra Historia</h1>
            <p class="hero-subtitle">Conservación, preservación y eliminacion en cada Archivo</p>
          </div>
        </div>
      </div>
    </div>

    <!-- Navigation Tabs -->
    <div class="navigation-section">
      <q-tabs
        v-model="activeTab"
        class="custom-tabs"
        indicator-color="amber-8"
        active-color="amber-8"
        align="justify"
        dense
      >
        <q-tab
          v-for="tab in tabs"
          :key="tab.name"
          :name="tab.name"
          :icon="tab.icon"
          :label="tab.label"
          class="tab-item"
        />
      </q-tabs>
    </div>

    <!-- Content Container -->
    <div class="content-container">
      <q-tab-panels
        v-model="activeTab"
        animated
        transition-prev="slide-right"
        transition-next="slide-left"
      >
        <!-- Misión y Visión -->
        <q-tab-panel name="mission" class="tab-panel">
          <div class="section-grid">
            <q-card
              class="mission-card animate-card"
              :class="{ 'card-visible': activeTab === 'mission' }"
              flat
            >
              <div class="card-header mission-header">
                <q-icon name="star" size="3rem" color="amber-8" />
                <h2>Nuestra Misión</h2>
              </div>
              <q-card-section class="card-content">
                <p class="mission-text">
                  Conservar, custodiar y difundir el patrimonio documental de la región,
                  garantizando el acceso a la información pública y preservando la memoria
                  histórica.
                </p>
              </q-card-section>
            </q-card>

            <q-card
              class="vision-card animate-card"
              :class="{ 'card-visible': activeTab === 'mission' }"
              flat
            >
              <div class="card-header vision-header">
                <q-icon name="visibility" size="3rem" color="deep-orange-8" />
                <h2>Nuestra Visión</h2>
              </div>
              <q-card-section class="card-content">
                <p class="vision-text">
                  Ser un referente nacional en la preservación documental, con innovación
                  tecnológica y calidad en el servicio.
                </p>
              </q-card-section>
            </q-card>
          </div>
        </q-tab-panel>

        <!-- Servicios -->
        <q-tab-panel name="services" class="tab-panel">
          <div class="services-grid">
            <q-card
              v-for="(service, index) in services"
              :key="service.id"
              class="service-card animate-card"
              :class="{ 'card-visible': activeTab === 'services' }"
              :style="{ 'animation-delay': `${index * 0.1}s` }"
              flat
            >
              <q-img :src="service.image" class="service-image" :ratio="4 / 3">
                <div class="service-overlay">
                  <q-icon :name="service.icon" size="3rem" color="white" />
                </div>
              </q-img>
              <q-card-section>
                <h3 class="service-title">{{ service.title }}</h3>
                <p class="service-description">{{ service.description }}</p>
              </q-card-section>
            </q-card>
          </div>
        </q-tab-panel>

        <!-- Normativas -->
        <q-tab-panel name="standards" class="tab-panel">
          <div class="standards-container">
            <q-card
              class="standards-card animate-card"
              :class="{ 'card-visible': activeTab === 'standards' }"
              flat
            >
              <div class="card-header standards-header">
                <q-icon name="verified" size="3rem" color="green-8" />
                <h2>Certificaciones y Normativas</h2>
              </div>
              <q-card-section>
                <div class="certifications-grid">
                  <div v-for="cert in certifications" :key="cert.id" class="cert-item">
                    <q-icon :name="cert.icon" size="2rem" :color="cert.color" />
                    <h4>{{ cert.title }}</h4>
                    <p>{{ cert.description }}</p>
                  </div>
                </div>
              </q-card-section>
            </q-card>
          </div>
        </q-tab-panel>

        <!-- Historia -->
        <q-tab-panel name="history" class="tab-panel">
          <div class="timeline-container">
            <h2 class="section-title">Nuestra Trayectoria</h2>
            <div class="timeline">
              <div
                v-for="(event, index) in timeline"
                :key="event.id"
                class="timeline-item animate-card"
                :class="{ 'card-visible': activeTab === 'history' }"
                :style="{ 'animation-delay': `${index * 0.2}s` }"
              >
                <div class="timeline-marker">
                  <q-icon name="circle" size="1rem" color="amber-8" />
                </div>
                <div class="timeline-content">
                  <h3 class="timeline-year">{{ event.year }}</h3>
                  <h4 class="timeline-title">{{ event.title }}</h4>
                  <p class="timeline-description">{{ event.description }}</p>
                </div>
              </div>
            </div>
          </div>
        </q-tab-panel>

        <!-- Actualidad -->
        <q-tab-panel name="present" class="tab-panel">
          <div class="present-container">
            <q-card
              class="present-card animate-card"
              :class="{ 'card-visible': activeTab === 'present' }"
              flat
            >
              <div class="card-header present-header">
                <q-icon name="today" size="3rem" color="blue-8" />
                <h2>Actualidad</h2>
              </div>
              <q-card-section>
                <div class="stats-grid">
                  <div v-for="stat in currentStats" :key="stat.id" class="stat-item">
                    <div class="stat-number">{{ stat.value }}</div>
                    <div class="stat-label">{{ stat.label }}</div>
                  </div>
                </div>
                <div class="present-text">
                  <p>
                    Documentación de gestión pública generada por entidades de la administración
                    estatal
                  </p>
                </div>
              </q-card-section>
            </q-card>
          </div>
        </q-tab-panel>

        <!-- Preparación -->
        <q-tab-panel name="process" class="tab-panel">
          <div class="process-container">
            <h2 class="section-title">Tramite</h2>
            <div class="process-steps">
              <div
                v-for="(step, index) in processSteps"
                :key="step.id"
                class="process-step animate-card"
                :class="{ 'card-visible': activeTab === 'process' }"
                :style="{ 'animation-delay': `${index * 0.15}s` }"
              >
                <div class="step-number">{{ index + 1 }}</div>
                <q-card class="step-card" flat>
                  <q-img :src="step.image" class="step-image" :ratio="16 / 9" />
                  <q-card-section>
                    <h3 class="step-title">{{ step.title }}</h3>
                    <p class="step-description">{{ step.description }}</p>
                  </q-card-section>
                </q-card>
              </div>
            </div>
          </div>
        </q-tab-panel>
      </q-tab-panels>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import LogAr from 'src/assets/img/b3.jpg'

// Estado reactivo
const activeTab = ref('mission')

// Configuración de tabs
const tabs = [
  { name: 'mission', label: 'Misión & Visión', icon: 'star' },
  { name: 'services', label: 'Servicios', icon: 'room_service' },
  { name: 'standards', label: 'Normativas', icon: 'verified' },
  { name: 'history', label: 'Archivo Historico', icon: 'history_edu' },
  { name: 'present', label: 'Archivo Administrativo', icon: 'menu_book' },
  { name: 'process', label: 'Archivo Intermedio', icon: 'book' },
]

// Datos de servicios
const services = [
  {
    id: 1,
    title: 'Atención al ciudadano',
    description:
      'Siempre estamos disputados para atender a los ciudadanos con la mayor eficiencia y calidad de servicio.',
    icon: 'autorenew',
    image:
      'data:image/jpeg;base64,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',
  },
  {
    id: 2,
    title: 'Acceso a la información',
    description: 'Informacion reciente y accesible para todos.',
    icon: 'vpn_key',
    image:
      'data:image/jpeg;base64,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',
  },
  {
    id: 3,
    title: 'Gestión documental',
    description: 'Gestion documental para toda la region de puno',
    icon: 'article',
    image:
      'data:image/jpeg;base64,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',
  },
  {
    id: 4,
    title: 'Conservación preventiva',
    description: 'Se conserva todos los documentos importantes al estylo de todo',
    icon: 'shield',
    image:
      'data:image/jpeg;base64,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',
  },
  {
    id: 5,
    title: 'Reprografía documental',
    description: 'Documento para observar todo a detalle.',
    icon: 'event',
    image:
      'data:image/jpeg;base64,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',
  },
]

// Certificaciones
const certifications = [
  {
    id: 1,
    title: 'LA',
    description: 'Ley de Archivos',
    icon: 'balance',
    color: 'green-8',
  },
  {
    id: 2,
    title: 'DGD',
    description: 'Directivas de Gestión Documental',
    icon: 'verified_user',
    color: 'blue-8',
  },
  {
    id: 3,
    title: 'RI',
    description: 'Reglamentos internos',
    icon: 'eco',
    color: 'green-6',
  },
  {
    id: 4,
    title: 'PC',
    description: 'Protocolos de conservación',
    icon: 'handshake',
    color: 'orange-8',
  },
]

// Timeline de historia
const timeline = [
  {
    id: 1,
    year: '1985',
    title: 'Nuestros Inicios',
    description:
      'Documentos antiguos que forman parte del patrimonio cultural e histórico de la región.',
  },
  {
    id: 2,
    year: '1995',
    title: 'Expansión Local',
    description: 'Apertura de nuestra segunda sucursal y incorporación de nuevos productos.',
  },
  {
    id: 3,
    year: '2005',
    title: 'Modernización',
    description: 'Renovación completa de instalaciones y certificaciones de calidad.',
  },
  {
    id: 4,
    year: '2015',
    title: 'Reconocimiento Regional',
    description: 'Premio a la mejor panadería tradicional de la región.',
  },
  {
    id: 5,
    year: '2023',
    title: 'Innovación Digital',
    description: 'Lanzamiento de plataforma online y servicio de delivery.',
  },
]

// Estadísticas actuales
const currentStats = [
  { id: 1, value: '38+', label: 'Años de Experiencia' },
  { id: 2, value: '15k+', label: 'Clientes Satisfechos' },
  { id: 3, value: '50+', label: 'Productos Únicos' },
  { id: 4, value: '5', label: 'Sucursales' },
]

// Pasos del proceso
const processSteps = [
  {
    id: 1,
    title: 'Seleccioanr una Ventanila',
    description:
      'Documentos en trámite o con valor administrativo temporal, en proceso de clasificación.',
    image:
      'data:image/jpeg;base64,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',
  },
  // {
  //   id: 2,
  //   title: 'Amasado Tradicional',
  //   description: 'Proceso de amasado lento que desarrolla el gluten y realza los sabores.',
  //   image:
  //     'https://images.unsplash.com/photo-1513475382585-d06e58bcb0e0?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80',
  // },
  // {
  //   id: 3,
  //   title: 'Fermentación Natural',
  //   description: 'Fermentación lenta que desarrolla sabores complejos y texturas únicas.',
  //   image:
  //     'https://images.unsplash.com/photo-1547558840-8ad564723b2b?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80',
  // },
  // {
  //   id: 4,
  //   title: 'Horneado Artesanal',
  //   description: 'Cocción en hornos de piedra a la temperatura perfecta para cada tipo de pan.',
  //   image:
  //     'https://images.unsplash.com/photo-1506459225024-1428097a7e18?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80',
  // },
]

// Lifecycle
onMounted(() => {
  // Inicialización si es necesaria
})
</script>

<style scoped>
.about-us-container {
  max-width: 1200px;
  margin: 0 auto;
  padding: 0;
}

/* Hero Section */
.hero-section {
  position: relative;
  height: 400px;
  overflow: hidden;
  border-radius: 16px;
  margin-bottom: 2rem;
}

.hero-image {
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.hero-overlay {
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  background: linear-gradient(135deg, rgba(0, 0, 0, 0.7) 0%, rgba(0, 0, 0, 0.3) 100%);
  display: flex;
  align-items: center;
  justify-content: center;
}

.hero-text {
  text-align: center;
  color: white;
}

.hero-title {
  font-size: 3.5rem;
  font-weight: 700;
  margin-bottom: 1rem;
  text-shadow: 2px 2px 4px rgba(0, 0, 0, 0.5);
}

.hero-subtitle {
  font-size: 1.25rem;
  font-weight: 300;
  opacity: 0.9;
}

/* Navigation */
.navigation-section {
  margin-bottom: 2rem;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
  border-radius: 12px;
  overflow: hidden;
}

.custom-tabs {
  background: white;
}

.tab-item {
  transition: all 0.3s ease;
}

.tab-item:hover {
  background-color: rgba(255, 193, 7, 0.1);
}

/* Content Container */
.content-container {
  min-height: 600px;
}

.tab-panel {
  padding: 0;
}

/* Animations */
.animate-card {
  opacity: 0;
  transform: translateY(30px);
  transition: all 0.6s cubic-bezier(0.4, 0, 0.2, 1);
}

.card-visible {
  opacity: 1;
  transform: translateY(0);
}

/* Mission & Vision */
.section-grid {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 2rem;
  margin-top: 2rem;
}

.mission-card,
.vision-card {
  border-radius: 16px;
  box-shadow: 0 8px 32px rgba(0, 0, 0, 0.1);
  transition:
    transform 0.3s ease,
    box-shadow 0.3s ease;
}

.mission-card:hover,
.vision-card:hover {
  transform: translateY(-8px);
  box-shadow: 0 16px 48px rgba(0, 0, 0, 0.15);
}

.card-header {
  display: flex;
  align-items: center;
  gap: 1rem;
  padding: 2rem 2rem 1rem 2rem;
}

.card-header h2 {
  font-size: 1.75rem;
  font-weight: 600;
  margin: 0;
}

.mission-header {
  background: linear-gradient(135deg, #fff8e1 0%, #ffecb3 100%);
}

.vision-header {
  background: linear-gradient(135deg, #fce4ec 0%, #f8bbd9 100%);
}

.card-content {
  padding: 1rem 2rem 2rem 2rem;
}

.mission-text,
.vision-text {
  font-size: 1.1rem;
  line-height: 1.6;
  color: #424242;
}

/* Services */
.services-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
  gap: 2rem;
  margin-top: 2rem;
}

.service-card {
  border-radius: 16px;
  overflow: hidden;
  box-shadow: 0 8px 32px rgba(0, 0, 0, 0.1);
  transition:
    transform 0.3s ease,
    box-shadow 0.3s ease;
}

.service-card:hover {
  transform: translateY(-12px);
  box-shadow: 0 20px 60px rgba(0, 0, 0, 0.2);
}

.service-image {
  position: relative;
}

.service-overlay {
  position: absolute;
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%);
  background: rgba(0, 0, 0, 0.5);
  padding: 1rem;
  border-radius: 50%;
  backdrop-filter: blur(10px);
}

.service-title {
  font-size: 1.25rem;
  font-weight: 600;
  margin-bottom: 0.5rem;
  color: #1976d2;
}

.service-description {
  color: #666;
  line-height: 1.5;
}

/* Standards */
.standards-container {
  margin-top: 2rem;
}

.standards-card {
  border-radius: 16px;
  box-shadow: 0 8px 32px rgba(0, 0, 0, 0.1);
}

.standards-header {
  background: linear-gradient(135deg, #e8f5e8 0%, #c8e6c9 100%);
}

.certifications-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
  gap: 1.5rem;
  margin-top: 1rem;
}

.cert-item {
  text-align: center;
  padding: 1.5rem;
  border: 2px solid #f0f0f0;
  border-radius: 12px;
  transition: all 0.3s ease;
}

.cert-item:hover {
  border-color: #4caf50;
  background-color: #f9f9f9;
  transform: translateY(-4px);
}

.cert-item h4 {
  margin: 1rem 0 0.5rem 0;
  color: #2e7d32;
  font-weight: 600;
}

/* Timeline */
.timeline-container {
  margin-top: 2rem;
}

.section-title {
  text-align: center;
  font-size: 2.25rem;
  font-weight: 700;
  color: #1976d2;
  margin-bottom: 3rem;
}

.timeline {
  position: relative;
  padding: 0 2rem;
}

.timeline::before {
  content: '';
  position: absolute;
  left: 50%;
  transform: translateX(-50%);
  width: 4px;
  height: 100%;
  background: linear-gradient(to bottom, #ffc107, #ff9800);
  border-radius: 2px;
}

.timeline-item {
  display: flex;
  align-items: center;
  margin-bottom: 3rem;
  position: relative;
}

.timeline-item:nth-child(odd) {
  flex-direction: row-reverse;
}

.timeline-item:nth-child(odd) .timeline-content {
  text-align: right;
  margin-right: 3rem;
}

.timeline-item:nth-child(even) .timeline-content {
  margin-left: 3rem;
}

.timeline-marker {
  position: absolute;
  left: 50%;
  transform: translateX(-50%);
  background: white;
  padding: 0.5rem;
  border-radius: 50%;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.2);
  z-index: 2;
}

.timeline-content {
  flex: 1;
  background: white;
  padding: 2rem;
  border-radius: 16px;
  box-shadow: 0 8px 32px rgba(0, 0, 0, 0.1);
  max-width: 400px;
}

.timeline-year {
  font-size: 2rem;
  font-weight: 700;
  color: #ffc107;
  margin-bottom: 0.5rem;
}

.timeline-title {
  font-size: 1.25rem;
  font-weight: 600;
  color: #1976d2;
  margin-bottom: 0.5rem;
}

.timeline-description {
  color: #666;
  line-height: 1.5;
}

/* Present */
.present-container {
  margin-top: 2rem;
}

.present-card {
  border-radius: 16px;
  box-shadow: 0 8px 32px rgba(0, 0, 0, 0.1);
}

.present-header {
  background: linear-gradient(135deg, #e3f2fd 0%, #bbdefb 100%);
}

.stats-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(150px, 1fr));
  gap: 2rem;
  margin-bottom: 2rem;
}

.stat-item {
  text-align: center;
  padding: 1.5rem;
  background: linear-gradient(135deg, #f8f9fa 0%, #e9ecef 100%);
  border-radius: 12px;
  transition: transform 0.3s ease;
}

.stat-item:hover {
  transform: scale(1.05);
}

.stat-number {
  font-size: 2.5rem;
  font-weight: 700;
  color: #1976d2;
}

.stat-label {
  font-size: 0.875rem;
  color: #666;
  font-weight: 500;
  margin-top: 0.5rem;
}

.present-text p {
  font-size: 1.1rem;
  line-height: 1.6;
  color: #424242;
}

/* Process */
.process-container {
  margin-top: 2rem;
}

.process-steps {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
  gap: 2rem;
  margin-top: 3rem;
}

.process-step {
  position: relative;
}

.step-number {
  position: absolute;
  top: -1rem;
  left: 1rem;
  background: linear-gradient(135deg, #ffc107, #ff9800);
  color: white;
  width: 3rem;
  height: 3rem;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 1.25rem;
  font-weight: 700;
  z-index: 2;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.2);
}

.step-card {
  border-radius: 16px;
  overflow: hidden;
  box-shadow: 0 8px 32px rgba(0, 0, 0, 0.1);
  transition:
    transform 0.3s ease,
    box-shadow 0.3s ease;
  padding-top: 1rem;
}

.step-card:hover {
  transform: translateY(-8px);
  box-shadow: 0 16px 48px rgba(0, 0, 0, 0.15);
}

.step-image {
  border-radius: 12px;
  margin: 0 1rem;
}

.step-title {
  font-size: 1.25rem;
  font-weight: 600;
  color: #1976d2;
  margin-bottom: 0.5rem;
}

.step-description {
  color: #666;
  line-height: 1.5;
}

/* Responsive */
@media (max-width: 768px) {
  .hero-title {
    font-size: 2.5rem;
  }

  .section-grid {
    grid-template-columns: 1fr;
  }

  .timeline::before {
    left: 2rem;
  }

  .timeline-item,
  .timeline-item:nth-child(odd) {
    flex-direction: row;
  }

  .timeline-content,
  .timeline-item:nth-child(odd) .timeline-content {
    margin-left: 4rem;
    margin-right: 0;
    text-align: left;
  }

  .timeline-marker {
    left: 2rem;
    transform: translateX(-50%);
  }

  .stats-grid {
    grid-template-columns: repeat(2, 1fr);
  }
}

@media (max-width: 480px) {
  .hero-title {
    font-size: 2rem;
  }

  .services-grid {
    grid-template-columns: 1fr;
  }

  .process-steps {
    grid-template-columns: 1fr;
  }

  .stats-grid {
    grid-template-columns: 1fr;
  }
}
</style>
