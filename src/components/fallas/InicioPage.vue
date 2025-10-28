<template>
  <div class="flex flex-center q-pa-md">
    <q-card class="shadow-4" style="width: 100%; max-width: 1200px">
      <q-card-section class="bg-cyan-7">
        <div
          class="text-h6 text-center q-md text-bold shadow-10 text-shadow-10"
          style="letter-spacing: 10px"
        >
          Conoces al Personal?
        </div>
      </q-card-section>

      <q-card-section class="q-pa-md">
        <!-- Carrusel Principal -->
        <q-carousel
          v-model="slide"
          animated
          arrows
          navigation
          infinite
          height="500px"
          class="rounded-borders shadow-2"
          style="width: 1100px"
          autoplay
          :autoplay-delay="6000"
          @update:model-value="onSlideChange"
        >
          <q-carousel-slide
            v-for="(img, index) in images"
            :key="index"
            :name="index"
            class="relative-position"
          >
            <!-- Imagen de fondo -->
            <div
              class="absolute-full bg-cover bg-center"
              :style="{ backgroundImage: `url(${img.src})` }"
            >
              <!-- Overlay oscuro -->
              <div class="absolute-full bg-black" style="opacity: 0.4"></div>

              <!-- Contenido sobre la imagen -->
              <div class="absolute-full flex column justify-end q-pa-lg">
                <div class="row q-gutter-md justify-center">
                  <!-- Estadísticas -->
                  <div v-for="(stat, statIndex) in img.stats" :key="statIndex" class="col-auto">
                    <q-card
                      class="stat-card bg-white q-pa-md text-center cursor-pointer"
                      :class="{ 'stat-active': activeStatIndex === statIndex && slide === index }"
                      @click="showStatDetail(stat, statIndex)"
                      style="min-width: 120px; border-radius: 12px"
                    >
                      <div class="text-h4 text-primary q-mb-xs">
                        <q-icon :name="stat.icon" size="md" />
                      </div>
                      <div class="text-h5 text-weight-bold text-dark">
                        {{ animatedValues[`${index}-${statIndex}`] || stat.value }}
                      </div>
                      <div class="text-caption text-grey-7">{{ stat.label }}</div>
                    </q-card>
                  </div>
                </div>
              </div>
            </div>
          </q-carousel-slide>
        </q-carousel>
      </q-card-section>

      <!-- Modal de detalle de estadística -->

      <q-dialog v-model="showStatModal" persistent>
        <q-card class="stat-detail-modal" style="min-width: 400px">
          <!-- Cabecera -->
          <q-card-section class="row items-center bg-amber">
            <div class="text-h6">Información Actual: {{ nombre }}</div>
            <q-space />
            <q-btn icon="close" flat round dense v-close-popup />
          </q-card-section>

          <!-- Contenido principal -->
          <q-card-section class="text-center q-pt-lg">
            <div v-if="selectedStat">
              <!-- Carrusel automático con flip-cards -->
              <q-carousel
                v-if="selectedStat.detailImage && selectedStat.detailImage.length"
                v-model="carouselSlide"
                animated
                arrows
                navigation
                infinite
                autoplay
                :autoplay-delay="4000"
                height="200px"
                class="rounded-borders"
              >
                <q-carousel-slide
                  v-for="(item, index) in selectedStat.detailImage"
                  :key="index"
                  :name="index"
                  class="flex flex-center"
                >
                  <!-- Card con efecto flip -->
                  <div class="flip-card" @click="flipIndex = flipIndex === index ? null : index">
                    <div class="flip-card-inner" :class="{ flipped: flipIndex === index }">
                      <!-- Lado frontal -->
                      <div class="flip-card-front">
                        <img
                          :src="item.src"
                          :alt="selectedStat.label"
                          style="
                            max-width: 200px;
                            max-height: 150px;
                            border-radius: 8px;
                            object-fit: cover;
                          "
                        />
                      </div>
                      <!-- Lado trasero -->
                      <div class="flip-card-back flex flex-center">
                        <div class="text-body2 text-white">
                          {{ item.text }}
                        </div>
                      </div>
                    </div>
                  </div>
                </q-carousel-slide>
              </q-carousel>

              <!-- Info de la estadística -->
              <div class="text-h4 text-primary q-mb-sm q-mt-lg">
                <q-icon :name="selectedStat.icon" size="lg" />
              </div>
              <div class="text-h3 text-weight-bold text-dark q-mb-sm">
                {{ selectedStat.value }}
              </div>
              <div class="text-h6 text-grey-8 q-mb-md">{{ selectedStat.label }}</div>
              <div class="text-body1 text-grey-7">{{ selectedStat.description }}</div>
            </div>
          </q-card-section>

          <!-- Botón cerrar -->
          <q-card-actions align="center" class="q-pt-lg">
            <q-btn label="Cerrar" color="primary" v-close-popup />
          </q-card-actions>
        </q-card>
      </q-dialog>
    </q-card>
  </div>
</template>

<script setup>
import { ref, onMounted, onUnmounted, watch, reactive } from 'vue'
import carousel3 from 'assets/img/b4.jpg'
import carousel2 from 'assets/img/b1.jpg'
import fondo from 'assets/img/b3.jpg'

// Variables reactivas
const slide = ref(0)
const showStatModal = ref(false)
const selectedStat = ref(null)
const activeStatIndex = ref(0)
const animatedValues = reactive({})
const autoStatInterval = ref(null)

const nombre = 'Ever'

//Carrusel del Modal
const carouselSlide = ref(0) // para controlar el carrusel
const flipIndex = ref(null) // para controlar qué tarjeta está volteada

// Configuración de imágenes con estadísticas
const images = ref([
  {
    src: carousel3,
    stats: [
      {
        icon: 'account_circle',
        value: '2.5M',
        label: 'Directores',
        description: `${nombre}: Ciudadanos beneficiados con programas sociales en todo el territorio nacional.`,
        detailImage: [
          {
            src: 'https://images.unsplash.com/photo-1529156069898-49953e39b3ac?w=300&h=200&fit=crop',
            text: 'Mensaje especial para la primera imagen.',
          },
          {
            src: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQOB2Qs6R7mOE7ADIKiA7ivpk4LBETQEcnm6ufsb57Gi2bSEWr3RGOheGsGPDKJnDsVuj9cNKOLp8C0gHk19ZOsnzL1nXdt35d4ndJ2Vdwy',
            text: 'Otro mensaje diferente para la segunda imagen.',
          },
        ],
      },

      // {
      //   icon: 'business',
      //   value: '85%',
      //   label: 'Modernización',
      //   description: 'Porcentaje de digitalización alcanzado en servicios gubernamentales.',
      //   detailImage:
      //     'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=300&h=200&fit=crop',
      // },
      // {
      //   icon: 'eco',
      //   value: '30%',
      //   label: 'Reducción CO2',
      //   description: 'Disminución de emisiones contaminantes gracias a políticas ambientales.',
      //   detailImage:
      //     'https://images.unsplash.com/photo-1441974231531-c6227db76b6e?w=300&h=200&fit=crop',
      // },
    ],
  },
  {
    src: carousel2,
    stats: [
      {
        icon: 'gavel',
        value: '1,200',
        label: 'Notarios',
        description: 'Centros de salud modernizados y equipados con tecnología de punta.',
        detailImage: [
          {
            src: 'data:image/jpeg;base64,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',
            text: 'Mensaje especial para la primera imagen.',
          },
          {
            src: 'data:image/jpeg;base64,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',
            text: 'Otro mensaje diferente para la segunda imagen.',
          },
        ],
      },
      // {
      //   icon: 'health_and_safety',
      //   value: '95%',
      //   label: 'Cobertura',
      //   description: 'Porcentaje de población con acceso garantizado a servicios de salud.',
      //   detailImage:
      //     'https://images.unsplash.com/photo-1559757148-5c350d0d3c56?w=300&h=200&fit=crop',
      // },
      // {
      //   icon: 'medication',
      //   value: '100%',
      //   label: 'Medicamentos',
      //   description: 'Disponibilidad gratuita de medicamentos esenciales en todo el país.',
      //   detailImage:
      //     'https://images.unsplash.com/photo-1471864190281-a93a3070b6de?w=300&h=200&fit=crop',
      // },
    ],
  },
  {
    src: fondo,
    stats: [
      {
        icon: 'account_tree',
        value: '3.8M',
        label: 'Organigrama',
        description: 'Personal activos en el sistema educativo nacional modernizado.',
        detailImage: [
          {
            src: 'data:image/png;base64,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',
            text: 'Mensaje para la primera imagen del tercer slide.',
          },
        ],
      },
      // {
      //   icon: 'computer',
      //   value: '8,500',
      //   label: 'Escuelas Digital',
      //   description: 'Instituciones educativas equipadas con tecnología y conectividad.',
      //   detailImage:
      //     'https://images.unsplash.com/photo-1503676260728-1c00da094a0b?w=300&h=200&fit=crop',
      // },
      // {
      //   icon: 'psychology',
      //   value: '180K',
      //   label: 'Docentes',
      //   description: 'Profesores capacitados en metodologías innovadoras de enseñanza.',
      //   detailImage:
      //     'https://images.unsplash.com/photo-1544717297-fa95b6ee9643?w=300&h=200&fit=crop',
      // },
    ],
  },
])

// Función para animar valores numéricos
const animateValue = (key, targetValue, duration = 2000) => {
  const numValue = parseFloat(targetValue.replace(/[^\d.]/g, ''))
  const suffix = targetValue.replace(/[\d.]/g, '')
  let startValue = 0
  const increment = numValue / (duration / 50)

  const animate = () => {
    startValue += increment
    if (startValue >= numValue) {
      animatedValues[key] = targetValue
      return
    }

    const currentFormatted = Math.floor(startValue) + suffix
    animatedValues[key] = currentFormatted
    setTimeout(animate, 50)
  }

  animate()
}

// Función para mostrar detalle de estadística
const showStatDetail = (stat, statIndex) => {
  selectedStat.value = stat
  activeStatIndex.value = statIndex
  showStatModal.value = true
}

// Función cuando cambia el slide
const onSlideChange = (newSlide) => {
  // Reiniciar animaciones para el nuevo slide
  setTimeout(() => {
    const currentImage = images.value[newSlide]
    currentImage.stats.forEach((stat, index) => {
      const key = `${newSlide}-${index}`
      animateValue(key, stat.value, 1500)
    })

    // Reiniciar animación automática de estadísticas
    startAutoStatAnimation(newSlide)
  }, 500)
}

// Animación automática de estadísticas
const startAutoStatAnimation = (slideIndex) => {
  if (autoStatInterval.value) {
    clearInterval(autoStatInterval.value)
  }

  const currentStats = images.value[slideIndex].stats
  let currentStatIndex = 0

  autoStatInterval.value = setInterval(() => {
    if (slide.value === slideIndex) {
      activeStatIndex.value = currentStatIndex
      currentStatIndex = (currentStatIndex + 1) % currentStats.length
    }
  }, 2000)
}

// Inicializar animaciones cuando se monta el componente
onMounted(() => {
  // Animar valores iniciales
  const initialImage = images.value[0]
  initialImage.stats.forEach((stat, index) => {
    const key = `0-${index}`
    setTimeout(() => {
      animateValue(key, stat.value, 2000)
    }, index * 300)
  })

  // Iniciar animación automática de estadísticas
  setTimeout(() => {
    startAutoStatAnimation(0)
  }, 1000)
})

// Limpiar intervalos al desmontar
onUnmounted(() => {
  if (autoStatInterval.value) {
    clearInterval(autoStatInterval.value)
  }
})

// Observar cambios en el slide
watch(slide, () => {
  activeStatIndex.value = 0
})
</script>

<style scoped>
.stat-card {
  transition: all 0.3s ease;
  transform: scale(1);
}

.stat-card:hover {
  transform: scale(1.05);
  box-shadow: 0 8px 25px rgba(0, 0, 0, 0.15);
}

.stat-active {
  transform: scale(1.1);
  box-shadow: 0 10px 30px rgba(25, 118, 210, 0.3);
  border: 2px solid #1976d2;
}

.stat-detail-modal {
  border-radius: 12px;
}

.stat-image-container {
  display: flex;
  justify-content: center;
  align-items: center;
}

.stat-detail-image {
  animation: fadeInScale 0.5s ease-out;
  box-shadow: 0 4px 15px rgba(0, 0, 0, 0.2);
}

@keyframes fadeInScale {
  from {
    opacity: 0;
    transform: scale(0.8);
  }
  to {
    opacity: 1;
    transform: scale(1);
  }
}

.bg-cover {
  background-size: cover;
}

.bg-center {
  background-position: center;
}

.flip-card {
  perspective: 1000px;
  width: 200px;
  height: 150px;
  cursor: pointer;
}

.flip-card-inner {
  position: relative;
  width: 100%;
  height: 100%;
  text-align: center;
  transition: transform 0.6s;
  transform-style: preserve-3d;
}

.flip-card-inner.flipped {
  transform: rotateY(180deg);
}

.flip-card-front,
.flip-card-back {
  position: absolute;
  width: 100%;
  height: 100%;
  border-radius: 8px;
  backface-visibility: hidden;
}

.flip-card-front {
  background: #fff;
}

.flip-card-back {
  background: #1976d2;
  color: white;
  transform: rotateY(180deg);
  display: flex;
  justify-content: center;
  align-items: center;
  padding: 10px;
}
</style>
