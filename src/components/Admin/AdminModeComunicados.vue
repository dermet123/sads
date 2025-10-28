<template>
  <q-page>
    <!-- Header Section -->
    <div class="q-pa-md">
      <h1 class="text-h4 q-mb-md">Panel de Administración - Comunicados</h1>
      <p class="text-subtitle1">Gestión de comunicados oficiales</p>
    </div>

    <div class="q-pa-md">
      <!-- Search and Filter Section -->
      <div class="row q-col-gutter-md q-mb-md">
        <div class="col-md-6 col-12">
          <q-input
            v-model="buscarTexto"
            outlined
            placeholder="Buscar comunicados..."
            clearable
          >
            <template v-slot:prepend>
              <q-icon name="search" />
            </template>
          </q-input>
        </div>

        <div class="col-md-3 col-12">
          <q-select
            v-model="filtrarTypo"
            :options="typoOpciones"
            outlined
            placeholder="Filtrar por tipo"
            clearable
            emit-value
            map-options
          >
            <template v-slot:prepend>
              <q-icon name="filter_list" />
            </template>
          </q-select>
        </div>

        <div class="col-md-3 col-12">
          <q-btn
            color="primary"
            icon="add"
            label="Nuevo Comunicado"
            @click="crearNuevoComunicado"
            class="full-width"
          />
        </div>
      </div>

      <!-- Stats Section -->
      <div class="row q-col-gutter-md q-mb-md">
        <div class="col-md-3 col-6">
          <q-card class="q-pa-sm">
            <div class="text-center">
              <q-icon name="announcement" size="28px" color="primary" />
              <div class="text-h5 text-weight-bold">{{ totalComunicados }}</div>
              <div class="text-caption">Total Comunicados</div>
            </div>
          </q-card>
        </div>
        <div class="col-md-3 col-6">
          <q-card class="q-pa-sm">
            <div class="text-center">
              <q-icon name="today" size="28px" color="positive" />
              <div class="text-h5 text-weight-bold">{{ comunicadosHoy }}</div>
              <div class="text-caption">Hoy</div>
            </div>
          </q-card>
        </div>
        <div class="col-md-3 col-6">
          <q-card class="q-pa-sm">
            <div class="text-center">
              <q-icon name="priority_high" size="28px" color="negative" />
              <div class="text-h5 text-weight-bold">{{ comunicadosUrgentes }}</div>
              <div class="text-caption">Urgentes</div>
            </div>
          </q-card>
        </div>
        <div class="col-md-3 col-6">
          <q-card class="q-pa-sm">
            <div class="text-center">
              <q-icon name="visibility" size="28px" color="info" />
              <div class="text-h5 text-weight-bold">{{ totalVistas }}</div>
              <div class="text-caption">Visualizaciones</div>
            </div>
          </q-card>
        </div>
      </div>

      <!-- Admin Actions -->
      <div class="q-mb-md">
        <q-card>
          <q-card-section>
            <div class="row items-center">
              <div class="col-md-6 col-12">
                <h5 class="q-my-none">Acciones Administrativas</h5>
              </div>
              <div class="col-md-6 col-12 row q-col-gutter-sm justify-end">
                <q-btn color="secondary" icon="archive" label="Archivar Seleccionados" dense />
                <q-btn color="negative" icon="delete" label="Eliminar Seleccionados" dense />
                <q-btn color="info" icon="download" label="Exportar Datos" dense />
              </div>
            </div>
          </q-card-section>
        </q-card>
      </div>

      <!-- Loading State -->
      <div v-if="loading" class="text-center q-pa-md">
        <q-spinner-dots size="40px" color="primary" />
        <div class="q-mt-sm">Cargando comunicados...</div>
      </div>

      <!-- Comunicados Table -->
      <q-card v-else>
        <q-table
          :rows="paginatedComunicados"
          :columns="columns"
          row-key="id"
          selection="multiple"
          v-model:selected="selectedRows"
          :pagination="{ rowsPerPage: 0 }"
        >
          <template v-slot:body-cell-tipo="props">
            <q-td :props="props">
              <q-chip
                :color="typoColor(props.row.tipo)"
                :text-color="getTypeTextColor(props.row.tipo)"
                dense
                :icon="TypoIcon(props.row.tipo)"
              >
                {{ props.row.tipo.toUpperCase() }}
              </q-chip>
            </q-td>
          </template>

          <template v-slot:body-cell-fecha="props">
            <q-td :props="props">
              {{ formaterFecha(props.row.fecha) }}
            </q-td>
          </template>

          <template v-slot:body-cell-acciones="props">
            <q-td :props="props" class="q-gutter-xs">
              <q-btn
                flat
                round
                size="sm"
                color="primary"
                icon="visibility"
                @click="verComunicado(props.row)"
              >
                <q-tooltip>Ver detalles</q-tooltip>
              </q-btn>
              <q-btn
                flat
                round
                size="sm"
                color="secondary"
                icon="edit"
                @click="editarComunicado(props.row)"
              >
                <q-tooltip>Editar</q-tooltip>
              </q-btn>
              <q-btn
                flat
                round
                size="sm"
                color="negative"
                icon="delete"
                @click="confirmarEliminar(props.row)"
              >
                <q-tooltip>Eliminar</q-tooltip>
              </q-btn>
            </q-td>
          </template>
        </q-table>
      </q-card>

      <!-- Empty State -->
      <div v-if="!loading && filteredComunicados.length === 0" class="text-center q-pa-md">
        <q-icon name="search_off" size="48px" color="grey-5" />
        <h5 class="text-grey-6 q-mt-sm">No se encontraron comunicados</h5>
        <p class="text-grey-6">Intenta ajustar los filtros de búsqueda</p>
      </div>

      <!-- Pagination -->
      <div class="row justify-center q-mt-md" v-if="totalPages > 1">
        <q-pagination
          v-model="currentPage"
          :max="totalPages"
          :max-pages="5"
          boundary-numbers
          direction-links
          outline
          color="primary"
        />
      </div>
    </div>

    <!-- Ver Comunicado Dialog -->
    <q-dialog v-model="showDialog" maximized persistent transition-show="slide-up" transition-hide="slide-down">
      <q-card>
        <q-card-section class="row items-center">
          <div class="text-h6">Detalles del Comunicado</div>
          <q-space />
          <q-btn icon="close" flat round dense v-close-popup />
        </q-card-section>

        <q-separator />

        <q-card-section class="q-pa-md scroll" v-if="selectedComunicado">
          <div class="row q-col-gutter-md">
            <div class="col-md-8 col-12">
              <h3 class="text-h5 text-weight-bold q-mb-md">{{ selectedComunicado.titulo }}</h3>

              <div class="q-mb-md">
                <q-chip
                  :color="typoColor(selectedComunicado.tipo)"
                  :text-color="getTypeTextColor(selectedComunicado.tipo)"
                  :icon="TypoIcon(selectedComunicado.tipo)"
                >
                  {{ selectedComunicado.tipo.toUpperCase() }}
                </q-chip>
                <q-chip outline>
                  #{{ selectedComunicado.numero.toString().padStart(4, '0') }}
                </q-chip>
              </div>

              <div class="q-mb-lg">
                <div class="q-mb-sm">
                  <q-icon name="event" class="q-mr-xs" />
                  <strong>Fecha:</strong> {{ formaterFecha(selectedComunicado.fecha) }}
                </div>
                <div class="q-mb-sm">
                  <q-icon name="person" class="q-mr-xs" />
                  <strong>Autor:</strong> {{ selectedComunicado.autor }}
                </div>
                <div class="q-mb-sm">
                  <q-icon name="category" class="q-mr-xs" />
                  <strong>Tipo:</strong> {{ selectedComunicado.tipo }}
                </div>
              </div>

              <div class="q-mb-lg">
                <h5 class="text-weight-bold q-mb-sm">Descripción</h5>
                <p>{{ selectedComunicado.descripcion }}</p>
              </div>

              <div class="q-mb-lg">
                <h5 class="text-weight-bold q-mb-sm">Contenido Detallado</h5>
                <div>
                  <p>{{ selectedComunicado.contenido }}</p>
                </div>
              </div>
            </div>

            <div class="col-md-4 col-12">
              <q-card flat bordered>
                <q-card-section>
                  <h5 class="q-my-none">Acciones</h5>
                </q-card-section>
                <q-card-section class="q-pa-none">
                  <q-list>
                    <q-item clickable @click="editarComunicado(selectedComunicado)">
                      <q-item-section avatar>
                        <q-icon name="edit" color="primary" />
                      </q-item-section>
                      <q-item-section>Editar Comunicado</q-item-section>
                    </q-item>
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
                    <q-item clickable @click="confirmarEliminar(selectedComunicado)">
                      <q-item-section avatar>
                        <q-icon name="delete" color="negative" />
                      </q-item-section>
                      <q-item-section>Eliminar</q-item-section>
                    </q-item>
                  </q-list>
                </q-card-section>
              </q-card>

              <q-card flat bordered class="q-mt-md">
                <q-card-section>
                  <h5 class="q-my-none">Estadísticas</h5>
                </q-card-section>
                <q-card-section>
                  <div class="q-mb-sm">
                    <q-icon name="visibility" class="q-mr-sm" />
                    <span>{{ selectedComunicado.vistas }} visualizaciones</span>
                  </div>
                  <div class="q-mb-sm">
                    <q-icon name="schedule" class="q-mr-sm" />
                    <span>Publicado hace {{ TiempoTrans(selectedComunicado.fecha) }}</span>
                  </div>
                </q-card-section>
              </q-card>

              <q-card flat bordered class="q-mt-md">
                <q-card-section>
                  <h5 class="q-my-none">Estado de Publicación</h5>
                </q-card-section>
                <q-card-section>
                  <q-option-group
                    v-model="estadoPublicacion"
                    :options="opcionesEstado"
                    color="primary"
                  />
                  <div class="q-mt-md">
                    <q-btn color="primary" label="Actualizar Estado" @click="actualizarEstado" />
                  </div>
                </q-card-section>
              </q-card>
            </div>
          </div>
        </q-card-section>
      </q-card>
    </q-dialog>

    <!-- Editar/Crear Comunicado Dialog -->
    <q-dialog v-model="showEditDialog" persistent maximized>
      <q-card>
        <q-card-section class="row items-center">
          <div class="text-h6">{{ editMode ? 'Editar' : 'Crear' }} Comunicado</div>
          <q-space />
          <q-btn icon="close" flat round dense v-close-popup />
        </q-card-section>

        <q-separator />

        <q-card-section class="q-pa-md scroll">
          <q-form @submit="guardarComunicado" class="q-gutter-md">
            <div class="row q-col-gutter-md">
              <div class="col-md-8 col-12">
                <q-input
                  v-model="editedComunicado.titulo"
                  label="Título *"
                  outlined
                  :rules="[val => !!val || 'El título es obligatorio']"
                />

                <q-input
                  v-model="editedComunicado.descripcion"
                  label="Descripción *"
                  type="textarea"
                  outlined
                  autogrow
                  :rules="[val => !!val || 'La descripción es obligatoria']"
                />

                <q-input
                  v-model="editedComunicado.contenido"
                  label="Contenido Detallado *"
                  type="textarea"
                  outlined
                  autogrow
                  :rules="[val => !!val || 'El contenido es obligatorio']"
                />

                <q-input
                  v-model="editedComunicado.autor"
                  label="Autor *"
                  outlined
                  :rules="[val => !!val || 'El autor es obligatorio']"
                />
              </div>

              <div class="col-md-4 col-12">
                <q-select
                  v-model="editedComunicado.tipo"
                  :options="tiposDisponibles"
                  label="Tipo de Comunicado *"
                  outlined
                  :rules="[val => !!val || 'El tipo es obligatorio']"
                />

                <q-input
                  v-model="editedComunicado.fecha"
                  label="Fecha de Publicación *"
                  outlined
                  type="date"
                  :rules="[val => !!val || 'La fecha es obligatoria']"
                />

                <q-input
                  v-model="editedComunicado.img"
                  label="URL de Imagen"
                  outlined
                />

                <q-card flat bordered class="q-mt-md">
                  <q-card-section>
                    <h5 class="q-my-none">Estado de Publicación</h5>
                  </q-card-section>
                  <q-card-section>
                    <q-option-group
                      v-model="editedComunicado.estado"
                      :options="opcionesEstado"
                      color="primary"
                    />
                  </q-card-section>
                </q-card>
              </div>
            </div>

            <div class="row justify-end q-mt-md">
              <q-btn label="Cancelar" flat v-close-popup class="q-mr-sm" />
              <q-btn label="Guardar" type="submit" color="primary" />
            </div>
          </q-form>
        </q-card-section>
      </q-card>
    </q-dialog>

    <!-- Confirmar Eliminación Dialog -->
    <q-dialog v-model="showDeleteDialog" persistent>
      <q-card>
        <q-card-section class="row items-center">
          <q-avatar icon="warning" color="negative" text-color="white" />
          <span class="q-ml-sm">Confirmar Eliminación</span>
        </q-card-section>

        <q-card-section>
          ¿Está seguro que desea eliminar este comunicado? Esta acción no se puede deshacer.
        </q-card-section>

        <q-card-actions align="right">
          <q-btn flat label="Cancelar" color="primary" v-close-popup />
          <q-btn flat label="Eliminar" color="negative" @click="eliminarComunicado" v-close-popup />
        </q-card-actions>
      </q-card>
    </q-dialog>
  </q-page>
</template>

<script setup>
//Importaciones
import { ref, computed, onMounted } from 'vue'
import { useQuasar } from 'quasar'
import { useComunicadosStore } from '../../stores/comunicados-store'

const $q = useQuasar()
const comunicadosStore = useComunicadosStore()

// Variables reactivas
const comunicados = computed(() => comunicadosStore.comunicados)
const loading = computed(() => comunicadosStore.loading)
const buscarTexto = ref('')
const filtrarTypo = ref('')
const currentPage = ref(1)
const itemsPerPage = ref(10)
const showDialog = ref(false)
const showEditDialog = ref(false)
const showDeleteDialog = ref(false)
const selectedComunicado = ref(null)
const selectedRows = ref([])
const editMode = ref(false)
const comunicadoToDelete = ref(null)
const estadoPublicacion = ref('publicado')

// Comunicado para edición/creación
const editedComunicado = ref({
  id: null,
  numero: null,
  titulo: '',
  descripcion: '',
  contenido: '',
  fecha: new Date().toISOString().substr(0, 10),
  tipo: '',
  autor: '',
  vistas: 0,
  img: 'https://cdn.quasar.dev/img/parallax2.jpg',
  estado: 'publicado'
})

// Opciones de Filtro
const typoOpciones = [
  { label: 'Todos', value: '' },
  { label: 'General', value: 'general' },
  { label: 'Urgente', value: 'urgente' },
  { label: 'Informativo', value: 'informativo' },
  { label: 'Normativo', value: 'normativo' },
]

// Tipos disponibles para selección
const tiposDisponibles = [
  'general',
  'urgente',
  'informativo',
  'normativo'
]

// Opciones de estado
const opcionesEstado = [
  { label: 'Publicado', value: 'publicado' },
  { label: 'Borrador', value: 'borrador' },
  { label: 'Archivado', value: 'archivado' }
]

// Definición de columnas para la tabla
const columns = [
  { name: 'numero', label: 'Número', field: 'numero', sortable: true, align: 'left' },
  { name: 'titulo', label: 'Título', field: 'titulo', sortable: true, align: 'left' },
  { name: 'tipo', label: 'Tipo', field: 'tipo', sortable: true, align: 'center' },
  { name: 'autor', label: 'Autor', field: 'autor', sortable: true, align: 'left' },
  { name: 'fecha', label: 'Fecha', field: 'fecha', sortable: true, align: 'left' },
  { name: 'vistas', label: 'Vistas', field: 'vistas', sortable: true, align: 'center' },
  { name: 'acciones', label: 'Acciones', field: 'acciones', align: 'center' }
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
    estado: 'publicado'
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
    estado: 'publicado'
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
    estado: 'publicado'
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
    estado: 'borrador'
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
    estado: 'publicado'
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
    estado: 'archivado'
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
    estado: 'publicado'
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
    estado: 'publicado'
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

//Metodos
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

// Estadísticas
const totalComunicados = computed(() => filteredComunicados.value.length)

const comunicadosHoy = computed(() => {
  const today = new Date().toISOString().split('T')[0]
  return filteredComunicados.value.filter((c) => c.fecha === today).length
})

const comunicadosUrgentes = computed(() => {
  return filteredComunicados.value.filter((c) => c.tipo === 'urgente').length
})

const totalVistas = computed(() => {
  return filteredComunicados.value.reduce((sum, c) => sum + c.vistas, 0)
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

// Funciones de acción
const compartirComunicado = (comunicado) => {
  $q.notify({
    type: 'positive',
    message: `Comunicado #${comunicado.numero} compartido`,
    position: 'top',
  })
}

const descargarComunicado = (comunicado) => {
  $q.notify({
    type: 'positive',
    message: `Descargando comunicado #${comunicado.numero}`,
    position: 'top',
  })
}

const imprimirComunicado = (comunicado) => {
  $q.notify({
    type: 'positive',
    message: `Enviando a imprimir comunicado #${comunicado.numero}`,
    position: 'top',
  })
}

const crearNuevoComunicado = () => {
  editMode.value = false
  editedComunicado.value = {
    id: null,
    numero: comunicados.value.length + 1,
    titulo: '',
    descripcion: '',
    contenido: '',
    fecha: new Date().toISOString().substr(0, 10),
    tipo: '',
    autor: '',
    vistas: 0,
    img: 'https://cdn.quasar.dev/img/parallax2.jpg',
    estado: 'borrador'
  }
  showEditDialog.value = true
}

const editarComunicado = (comunicado) => {
  editMode.value = true
  editedComunicado.value = { ...comunicado }
  showEditDialog.value = true
}

const guardarComunicado = () => {
  if (editMode.value) {
    // Actualizar comunicado existente
    comunicadosStore.actualizarComunicado(editedComunicado.value)
  } else {
    // Crear nuevo comunicado
    comunicadosStore.agregarComunicado(editedComunicado.value)
  }
  
  showEditDialog.value = false
  $q.notify({
    type: 'positive',
    message: editMode.value ? 'Comunicado actualizado correctamente' : 'Nuevo comunicado creado',
    position: 'top'
  })
}

const confirmarEliminar = (comunicado) => {
  comunicadoToDelete.value = comunicado
  showDeleteDialog.value = true
}

const eliminarComunicado = () => {
  if (comunicadoToDelete.value) {
    comunicadosStore.eliminarComunicado(comunicadoToDelete.value.id)
    
    if (selectedComunicado.value && selectedComunicado.value.id === comunicadoToDelete.value.id) {
      showDialog.value = false
    }
    
    $q.notify({
      type: 'positive',
      message: `Comunicado #${comunicadoToDelete.value.numero} eliminado correctamente`,
      position: 'top'
    })
    
    comunicadoToDelete.value = null
  }
}

const actualizarEstado = () => {
  if (selectedComunicado.value) {
    const comunicadoActualizado = {
      ...selectedComunicado.value,
      estado: estadoPublicacion.value
    }
    comunicadosStore.actualizarComunicado(comunicadoActualizado)
    selectedComunicado.value.estado = estadoPublicacion.value
    
    $q.notify({
      type: 'positive',
      message: `Estado del comunicado actualizado a: ${estadoPublicacion.value}`,
      position: 'top'
    })
  }
}

// Lifecycle
onMounted(() => {
  cargarComunicados()
})
</script>