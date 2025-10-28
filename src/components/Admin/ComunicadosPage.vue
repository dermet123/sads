<template>
  <!-- Alto de la Pagina -->
  <q-page class="comunicado-pagina">
    <!-- menu de comunicados -->
    <div
      class="header-seccion q-pa-xl text-center bg-gradient-to-br from-primary to-secondary text-white"
    >
      <q-icon name="campaign" size="64px" class="q-mb-md" />
      <h1 class="text-h3 q-mb-md font-weight-bold">{{ titulo }}</h1>
      <p class="text-h6 opacity-90">{{ descripcion }}</p>
    </div>

    <!--Filtros-->
    <div class="q-pa-lg">
      <!-- Buscar Y usar Filtro -->
      <q-card flat bordered class="q-mb-lg shadow-3">
        <q-card-section class="row q-gutter-md items-center">
          <q-input
            v-model="buscarTexto"
            outlined
            placeholder="Buscar comunicados..."
            class="col-md-6 col-12"
            clearable
          >
            <!-- Poner icono antes de Buscar -->
            <template v-slot:prepend>
              <q-icon name="search" />
            </template>
          </q-input>
          <!-- Filtrar por tipo -->
          <q-select
            v-model="filtrarTypo"
            :options="typoOpciones"
            outlined
            placeholder="Filtrar por tipo"
            class="col-md-3 col-12"
            clearable
            emit-value
            map-options
          >
            <!-- Poner icono antes de Buscar -->
            <template v-slot:prepend>
              <q-icon name="filter_list" />
            </template>
          </q-select>

          <q-btn
            color="primary"
            icon="refresh"
            label="Actualizar"
            @click="cargarComunicados"
            class="col-md-2 col-12"
          />
        </q-card-section>
      </q-card>

      <!-- Cargando el estado -->
      <div v-if="loading" class="text-center q-pa-xl">
        <q-spinner-dots size="50px" color="primary" />
        <div class="q-mt-md text-grey-7">Cargando comunicados...</div>
      </div>

      <!-- Comunicados Grid -->
      <div v-else class="row q-col-gutter-md">
        <div
          v-for="comunicado in paginatedComunicados"
          :key="comunicado.id"
          class="col-12 col-sm-6 col-md-4"
        >
          <q-card
            class="comunicado-card cursor-pointer transition-all"
            :class="{ urgente: comunicado.tipo === 'urgente' }"
            @click="verComunicado(comunicado)"
          >
            <!-- Insignia de Prioridad -->
            <div
              v-if="comunicado.tipo === 'urgente'"
              class="priority-badge absolute-top-right q-ma-sm"
            >
              <q-chip color="negative" text-color="white" icon="priority_high" dense>
                URGENTE
              </q-chip>
            </div>

            <!-- Header con numero and tipo -->
            <q-card-section class="bg-grey-1 row items-center q-pa-md">
              <div class="comunicado-number text-h5 text-weight-bold text-primary">
                #{{ comunicado.numero.toString().padStart(4, '0') }}
              </div>
              <q-space />
              <q-chip
                :color="typoColor(comunicado.tipo)"
                :text-color="getTypeTextColor(comunicado.tipo)"
                dense
                :icon="TypoIcon(comunicado.tipo)"
              >
                {{ comunicado.tipo.toUpperCase() }}
              </q-chip>
            </q-card-section>

            <!-- Contenido del comunicado -->
            <q-card-section class="q-pa-md">
              <h3 class="text-h6 text-weight-bold q-mb-sm line-clamp-2">
                {{ comunicado.titulo }}
              </h3>
              <q-img
                :src="comunicado.img"
                :alt="comunicado.titulo"
                class="q-mb-md"
                style="height: 150px; object-fit: cover; border-radius: 4px"
              />
              <p class="text-grey-7 line-clamp-3 q-mb-md">
                {{ comunicado.descripcion }}
              </p>

              <!-- Meta info -->
              <div class="meeta-info row items-center text-grey-6 text-caption">
                <q-icon name="event" size="16px" class="q-mr-xs" />
                <span class="q-mr-md">{{ formaterFecha(comunicado.fecha) }}</span>
                <q-icon name="person" size="16px" class="q-mr-xs" />
                <span class="q-mr-md">{{ comunicado.autor }}</span>
                <q-space />
                <q-icon name="visibility" size="16px" class="q-mr-xs" />
                <span>{{ comunicado.vistas }}</span>
              </div>
            </q-card-section>

            <!-- Acciones -->
            <q-card-actions class="q-pa-md">
              <q-btn
                flat
                color="primary"
                icon="visibility"
                label="Ver detalles"
                @click.stop="verComunicado(comunicado)"
              />
              <q-space />
              <q-btn
                flat
                round
                color="grey-6"
                icon="share"
                @click.stop="compartirComunicado(comunicado)"
              >
                <q-tooltip>Compartir</q-tooltip>
              </q-btn>
              <q-btn
                flat
                round
                color="grey-6"
                icon="download"
                @click.stop="descargarComunicado(comunicado)"
              >
                <q-tooltip>Descargar PDF</q-tooltip>
              </q-btn>
            </q-card-actions>
          </q-card>
        </div>
      </div>

      <!-- Estado Vacio -->
      <div v-if="!loading && filteredComunicados.length === 0" class="text-center q-pa-xl">
        <q-icon name="search_off" size="64px" color="grey-5" />
        <h3 class="text-h5 text-grey-6 q-mt-md">No se encontraron comunicados</h3>
        <p class="text-grey-6">Intenta ajustar los filtros de búsqueda</p>
      </div>

      <!-- Paginacion -->
      <div class="row justify-center q-mt-lg" v-if="totalPages > 1">
        <q-pagination
          v-model="currentPage"
          :max="totalPages"
          :max-pages="7"
          boundary-numbers
          direction-links
          outline
          color="primary"
          active-design="unelevated"
          active-color="primary"
          active-text-color="white"
        />
      </div>
    </div>
    <!-- Modal dialogo -->
    <q-dialog v-model="showDialog" maximized>
      <q-card class="comunicado-detail">
        <q-card-section class="row items-center q-pb-none bg-primary text-white">
          <div class="text-h6">
            Comunicado #{{ selectedComunicado?.numero?.toString().padStart(4, '0') }}
          </div>
          <q-space />
          <q-btn flat round dense icon="close" @click="showDialog = false" />
        </q-card-section>

        <q-card-section class="q-pa-lg" v-if="selectedComunicado">
          <div class="row q-gutter-lg">
            <div class="col-md-8 col-12">
              <h1 class="text-h4 text-weight-bold q-mb-md">{{ selectedComunicado.titulo }}</h1>

              <div class="meta-info row q-gutter-md q-mb-lg">
                <div class="meta-item">
                  <q-icon name="event" class="q-mr-xs" />
                  <strong>Fecha:</strong> {{ formaterFecha(selectedComunicado.fecha) }}
                </div>
                <div class="meta-item">
                  <q-icon name="person" class="q-mr-xs" />
                  <strong>Autor:</strong> {{ selectedComunicado.autor }}
                </div>
                <div class="meta-item">
                  <q-icon name="category" class="q-mr-xs" />
                  <strong>Tipo:</strong> {{ selectedComunicado.tipo }}
                </div>
              </div>

              <div class="content-section">
                <h3 class="text-h6 text-weight-bold q-mb-md">Descripción</h3>
                <p class="text-body1 line-height-lg">{{ selectedComunicado.descripcion }}</p>
              </div>

              <div class="content-section q-mt-lg">
                <h3 class="text-h6 text-weight-bold q-mb-md">Contenido Detallado</h3>
                <div class="detailed-content">
                  <p class="text-body1 line-height-lg">{{ selectedComunicado.contenido }}</p>
                </div>
              </div>
            </div>

            <div class="col-md-4 col-12">
              <q-card flat bordered class="sticky-card">
                <q-card-section class="bg-grey-1">
                  <h4 class="text-h6 q-ma-none">Acciones</h4>
                </q-card-section>
                <q-card-section class="q-pa-none">
                  <q-list>
                    <q-item clickable @click="descargarComunicado(selectedComunicado)">
                      <q-item-section avatar>
                        <q-icon name="download" color="primary" />
                      </q-item-section>
                      <q-item-section>Descargar PDF</q-item-section>
                    </q-item>
                    <q-item clickable @click="compartirComunicado(selectedComunicado)">
                      <q-item-section avatar>
                        <q-icon name="share" color="primary" />
                      </q-item-section>
                      <q-item-section>Compartir</q-item-section>
                    </q-item>
                    <q-item clickable @click="imprimirComunicado(selectedComunicado)">
                      <q-item-section avatar>
                        <q-icon name="print" color="primary" />
                      </q-item-section>
                      <q-item-section>Imprimir</q-item-section>
                    </q-item>
                  </q-list>
                </q-card-section>
              </q-card>

              <q-card flat bordered class="q-mt-md">
                <q-card-section class="bg-grey-1">
                  <h4 class="text-h6 q-ma-none">Estadísticas</h4>
                </q-card-section>
                <q-card-section>
                  <div class="stat-row">
                    <q-icon name="visibility" class="q-mr-sm" />
                    <span>{{ selectedComunicado.vistas }} visualizaciones</span>
                  </div>
                  <div class="stat-row">
                    <q-icon name="schedule" class="q-mr-sm" />
                    <span>Publicado hace {{ TiempoTrans(selectedComunicado.fecha) }}</span>
                  </div>
                </q-card-section>
              </q-card>
            </div>
          </div>
        </q-card-section>
      </q-card>
    </q-dialog>
  </q-page>
</template>

<script setup>
import { ref, computed, onMounted } from 'vue'
import { useQuasar } from 'quasar'
import { useComunicadosStore } from '../../stores/comunicados-store'

//Variables menu de comunidados
const titulo = 'Comunicados Oficiales'
const descripcion = 'Areá de informatica y noticias corporativas'

const $q = useQuasar()

//variables de comunicados
const comunicadosStore = useComunicadosStore()
const comunicados = computed(() => comunicadosStore.comunicadosPublicados)
const loading = computed(() => comunicadosStore.loading)
//buscar texto
const buscarTexto = ref('')
//filtrar por tipo
const filtrarTypo = ref('')
const currentPage = ref(1)
//Cantidad a Mostrar
const itemsPerPage = ref(6)
//ver Dialogo
const showDialog = ref(false)
//seleccionar comunicado
const selectedComunicado = ref(null)

// Opciones de Filtro
const typoOpciones = [
  { label: 'Todos', value: '' },
  { label: 'General', value: 'general' },
  { label: 'Urgente', value: 'urgente' },
  { label: 'Informativo', value: 'informativo' },
  { label: 'Normativo', value: 'normativo' },
]

// Mock data (ya no se usa, ahora usamos el store)
/* const dataSedComunicados = [
  {
    id: 1,
    numero: 1,
    titulo: 'Nueva Política de Trabajo Remoto',
    descripcion:
      'Se establecen las nuevas directrices para el trabajo remoto en toda la organización, incluyendo horarios flexibles y herramientas digitales.',
    contenido:
      'A partir del próximo mes, se implementará la nueva política de trabajo remoto que permitirá a los empleados trabajar desde casa hasta 3 días por semana. Esta decisión se basa en los resultados positivos obtenidos durante el período de prueba y busca mejorar el equilibrio vida-trabajo de nuestro equipo.',
    fecha: '2024-08-20',
    tipo: 'normativo',
    autor: 'Recursos Humanos',
    vistas: 245,
    img: 'https://cdn.quasar.dev/img/parallax2.jpg',
  },
  {
    id: 2,
    numero: 2,
    titulo: 'Mantenimiento Programado del Sistema',
    descripcion:
      'El sistema principal estará en mantenimiento el próximo fin de semana. Se recomienda guardar todo el trabajo antes del viernes.',
    contenido:
      'Estimados colaboradores, les informamos que el próximo sábado 25 de agosto, desde las 22:00 hasta las 06:00 del domingo, se realizará mantenimiento programado en nuestros servidores principales. Durante este período, no será posible acceder a los sistemas corporativos.',
    fecha: '2024-08-22',
    tipo: 'urgente',
    autor: 'IT Corporativo',
    vistas: 189,
    img: 'https://cdn.quasar.dev/img/parallax2.jpg',
  },
  {
    id: 3,
    numero: 3,
    titulo: 'Celebración del Día del Empleado',
    descripcion:
      'Invitación a la celebración especial del Día del Empleado que se realizará en las instalaciones principales.',
    contenido:
      'Nos complace invitarlos a la celebración del Día del Empleado que tendrá lugar el próximo viernes 30 de agosto en el auditorio principal. Habrá actividades recreativas, almuerzo especial y reconocimientos a empleados destacados.',
    fecha: '2024-08-18',
    tipo: 'general',
    autor: 'Comunicaciones',
    vistas: 156,
    img: 'https://cdn.quasar.dev/img/parallax2.jpg',
  },
  {
    id: 4,
    numero: 4,
    titulo: 'Actualización de Protocolos de Seguridad',
    descripcion:
      'Se han actualizado los protocolos de seguridad corporativa. Es obligatorio revisar y firmar la nueva documentación.',
    contenido:
      'En cumplimiento con las nuevas regulaciones de seguridad, hemos actualizado nuestros protocolos. Todos los empleados deben completar el curso de actualización en la plataforma de e-learning antes del 30 de septiembre.',
    fecha: '2024-08-21',
    tipo: 'normativo',
    autor: 'Seguridad Corporativa',
    vistas: 201,
    img: 'https://cdn.quasar.dev/img/parallax2.jpg',
  },
  {
    id: 5,
    numero: 5,
    titulo: 'Resultados Trimestrales Publicados',
    descripcion:
      'Se han publicado los resultados financieros del tercer trimestre con cifras positivas para la organización.',
    contenido:
      'Nos complace compartir los excelentes resultados del tercer trimestre, que muestran un crecimiento del 15% respecto al trimestre anterior. Estos resultados reflejan el esfuerzo y dedicación de todo el equipo.',
    fecha: '2024-08-19',
    tipo: 'informativo',
    autor: 'Finanzas',
    vistas: 312,
    img: 'https://cdn.quasar.dev/img/parallax2.jpg',
  },
  {
    id: 6,
    numero: 6,
    titulo: 'Cambios en el Horario de Cafetería',
    descripcion:
      'A partir del lunes próximo, la cafetería corporativa tendrá nuevos horarios de atención.',
    contenido:
      'Informamos que a partir del lunes 26 de agosto, la cafetería corporativa extenderá su horario de atención: Desayuno: 7:00-9:30, Almuerzo: 12:00-14:30, Merienda: 15:30-17:00.',
    fecha: '2024-08-23',
    tipo: 'general',
    autor: 'Servicios Generales',
    vistas: 89,
    img: 'https://cdn.quasar.dev/img/parallax2.jpg',
  },
  {
    id: 7,
    numero: 7,
    titulo: 'Alerta de Seguridad Cibernética',
    descripcion:
      'Se ha detectado un incremento en intentos de phishing. Recomendaciones importantes para proteger la información corporativa.',
    contenido:
      'Hemos detectado un incremento significativo en intentos de phishing dirigidos a nuestra organización. Es crucial que no abran enlaces sospechosos y verifiquen la autenticidad de cualquier comunicación antes de proporcionar credenciales.',
    fecha: '2024-08-24',
    tipo: 'urgente',
    autor: 'Ciberseguridad',
    vistas: 278,
    img: 'https://cdn.quasar.dev/img/parallax2.jpg',
  },
  {
    id: 8,
    numero: 8,
    titulo: 'Programa de Capacitación Técnica',
    descripcion:
      'Nuevo programa de capacitación en tecnologías emergentes. Inscripciones abiertas hasta el 30 de agosto.',
    contenido:
      'Lanzamos nuestro nuevo programa de capacitación en inteligencia artificial, cloud computing y ciberseguridad. Las clases iniciarán el 5 de septiembre y tendrán una duración de 8 semanas.',
    fecha: '2024-08-17',
    tipo: 'informativo',
    autor: 'Desarrollo Humano',
    vistas: 167,
    img: 'https://cdn.quasar.dev/img/parallax2.jpg',
  },
] */

// Computed propiedades Filtros
const filteredComunicados = computed(() => {
  let filtro = comunicados.value
  //Opcion para buscar
  if (buscarTexto.value) {
    filtro = filtro.filter(
      (c) =>
        c.titulo.toLowerCase().includes(buscarTexto.value.toLowerCase()) ||
        c.descripcion.toLowerCase().includes(buscarTexto.value.toLowerCase()) ||
        c.autor.toLowerCase().includes(buscarTexto.value.toLowerCase()),
    )
  }
  // Filtrar por tipo
  if (filtrarTypo.value) {
    filtro = filtro.filter((c) => c.tipo === filtrarTypo.value)
  }

  return filtro
})

// Metodos
//comunicado
const cargarComunicados = async () => {
  try {
    await comunicadosStore.cargarComunicados()        
  } catch {
    $q.notify({
      type: 'negative',
      message: 'Error al cargar los comunicados',
      position: 'top'
    })
  }
}

//Cantidad de datos / cantidad de muestra por pagina
const totalPages = computed(() => {
  return Math.ceil(filteredComunicados.value.length / itemsPerPage.value)
})

//Calcular si existen data set
const paginatedComunicados = computed(() => {
  const start = (currentPage.value - 1) * itemsPerPage.value
  const end = start + itemsPerPage.value
  return filteredComunicados.value.slice(start, end)
})

//formaterar fecha
const formaterFecha = (datoString) => {
  const options = {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
    weekday: 'long',
  }
  return new Date(datoString).toLocaleDateString('es-ES', options)
}

//Color de Typo
const typoColor = (tipo) => {
  const color_typo = {
    general: 'blue',
    urgente: 'red',
    informativo: 'green',
    normativo: 'orange',
  }
  return color_typo[tipo] || 'grey'
}
//typo de color de texto
const getTypeTextColor = (tipo) => {
  return tipo === 'informativo' ? 'white' : 'white'
}

//Typo de icono
const TypoIcon = (tipo) => {
  const icones = {
    general: 'info',
    urgente: 'priority_high',
    informativo: 'announcement',
    normativo: 'gavel',
  }
  return icones[tipo] || 'article'
}

const verComunicado = (comunicado) => {
  selectedComunicado.value = comunicado
  showDialog.value = true

  comunicadosStore.incrementarVistas(comunicado.id)
}

//formatea el tiempo transcurrido
const TiempoTrans = (datoString) => {
  const now = new Date()
  const date = new Date(datoString)
  const diffTime = Math.abs(now - date)
  const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24))

  if (diffDays === 1) return '1 día'
  if (diffDays < 7) return `${diffDays} días`
  if (diffDays < 30) return `${Math.ceil(diffDays / 7)} semanas`
  return `${Math.ceil(diffDays / 30)} meses`
}
//Compartir comunicado
const compartirComunicado = (comunicado) => {
  $q.notify({
    type: 'positive',
    message: `Comunicado #${comunicado.numero} compartido`,
    position: 'top',
  })
}
//Descargar Comunicado
const descargarComunicado = (comunicado) => {
  $q.notify({
    type: 'positive',
    message: `Descargando comunicado #${comunicado.numero}`,
    position: 'top',
  })
}
//Imprimir Comunicado
const imprimirComunicado = (comunicado) => {
  $q.notify({
    type: 'positive',
    message: `Enviando a imprimir comunicado #${comunicado.numero}`,
    position: 'top',
  })
}

// Lifecycle
onMounted(() => {
  cargarComunicados()
})
</script>
<style lang="scss" scoped>
.comunicado-pagina {
  min-height: 100vh;
  background: linear-gradient(135deg, #f5f7fa 0%, #c3cfe2 100%);
}
.header-seccion {
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  //background-image: url();
  position: relative;
  overflow: hidden;

  &::before {
    content: '';
    position: absolute;
    top: 0;
    left: 0;
    right: 0;
    bottom: 0;
    background: url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ffffff' fill-opacity='0.1'%3E%3Ccircle cx='30' cy='30' r='4'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")
      repeat;
    opacity: 0.3;
  }
}

.comunicado-card {
  transition: all 0.3s ease;
  position: relative;
  overflow: hidden;
  /* Ocupa toda la altura del contenedor */
  display: flex;
  flex-direction: column;
  height: 100%;

  &:hover {
    transform: translateY(-4px);
    box-shadow: 0 12px 30px rgba(0, 0, 0, 0.15);
  }

  &.urgente {
    border-left: 4px solid var(--q-negative);

    &::before {
      content: '';
      position: absolute;
      top: 0;
      right: 0;
      width: 0;
      height: 0;
      border-left: 20px solid transparent;
      border-top: 20px solid var(--q-negative);
    }
  }
}

/* No crece - altura fija por sección */
.comunicado-card .q-card__section {
  flex: 0 0 auto;
}
/* Empuja hacia abajo - clave para alineación */
.comunicado-card .q-card__actions {
  margin-top: auto;
}
.meeta-info {
}

.priority-badge {
  z-index: 2;
}
.comunicado-number {
  font-family: 'Courier New', monospace;
}

.line-clamp-2 {
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
}

.line-clamp-3 {
  display: -webkit-box;
  -webkit-line-clamp: 3;
  -webkit-box-orient: vertical;
  overflow: hidden;
}

.comunicado-detail {
  .sticky-card {
    position: sticky;
    top: 20px;
  }

  .meta-info {
    border-left: 4px solid var(--q-primary);
    padding-left: 16px;
    background: rgba(25, 118, 210, 0.05);
    border-radius: 4px;
    padding: 16px;
  }

  .meta-item {
    display: flex;
    align-items: center;
    color: var(--q-dark);
  }

  .content-section {
    border-bottom: 1px solid #e0e0e0;
    padding-bottom: 24px;

    &:last-child {
      border-bottom: none;
    }
  }

  .detailed-content {
    background: #f8f9fa;
    padding: 20px;
    border-radius: 8px;
    border-left: 4px solid var(--q-primary);
  }

  .stat-row {
    display: flex;
    align-items: center;
    margin-bottom: 8px;
    color: var(--q-dark);
  }
}

.line-height-lg {
  line-height: 1.8;
}

.transition-all {
  transition: all 0.3s ease;
}

.body--dark {
  .comunicados-page {
    background: linear-gradient(135deg, #1a1a1a 0%, #2d2d2d 100%);
  }

  .stats-card:hover {
    border-left-color: var(--q-primary);
  }
}

@media (max-width: 599px) {
  .header-section {
    padding: 2rem 1rem;

    h1 {
      font-size: 1.5rem;
    }

    p {
      font-size: 1rem;
    }
  }

  .comunicado-card {
    margin-bottom: 1rem;
  }
}
</style>
