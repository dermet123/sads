<template>
  <div class="search-container">
    <!-- Header Section -->
    <div class="search-header">
      <div class="header-content">
        <div class="header-icon">
          <q-icon name="search" size="3.5rem" color="primary" />
        </div>
        <div class="header-text">
          <h1 class="header-title">Búsqueda Avanzada</h1>
          <p class="header-subtitle">Sistema de Consulta de Documentos</p>
        </div>
      </div>
    </div>

    <!-- Search Form -->
    <div class="search-form-section">
      <q-card class="search-card" flat>
        <q-card-section class="card-header">
          <div class="card-header-content">
            <q-icon name="filter_list" size="2rem" color="white" />
            <h2>Criterios de Búsqueda</h2>
          </div>
          <p class="card-description">Complete los campos necesarios para realizar la búsqueda</p>
        </q-card-section>

        <q-card-section class="card-body">
          <q-form @submit="realizarBusqueda" ref="searchFormRef" class="search-form">
            <div class="form-grid">
              <!-- Campo Emisor -->
              <div class="form-field">
                <q-input
                  v-model="searchData.emisor"
                  label="Emisor"
                  placeholder="Ingrese el nombre del emisor"
                  outlined
                  dense
                  class="custom-input"
                  :loading="isSearching"
                  clearable
                  @input="onEmisorChange"
                >
                  <template v-slot:prepend>
                    <q-icon name="person" color="primary" />
                  </template>
                  <template v-slot:hint>
                    <div class="input-hint">Persona o entidad que emite el documento</div>
                  </template>
                </q-input>

                <!-- Sugerencias para Emisor -->
                <div
                  v-if="showEmisorSuggestions && emisorSuggestions.length"
                  class="suggestions-dropdown"
                >
                  <div
                    v-for="suggestion in emisorSuggestions"
                    :key="suggestion.id"
                    class="suggestion-item"
                    @click="selectEmisorSuggestion(suggestion)"
                  >
                    <q-icon name="person" size="1.2rem" color="primary" />
                    <div class="suggestion-text">
                      <div class="suggestion-name">{{ suggestion.nombre }}</div>
                      <div class="suggestion-cargo">{{ suggestion.cargo }}</div>
                    </div>
                  </div>
                </div>
              </div>

              <!-- Campo Receptor -->
              <div class="form-field">
                <q-input
                  v-model="searchData.receptor"
                  label="Receptor"
                  placeholder="Ingrese el nombre del receptor"
                  outlined
                  dense
                  class="custom-input"
                  :loading="isSearching"
                  clearable
                  @input="onReceptorChange"
                >
                  <template v-slot:prepend>
                    <q-icon name="people" color="secondary" />
                  </template>
                  <template v-slot:hint>
                    <div class="input-hint">Destinatario del documento</div>
                  </template>
                </q-input>

                <!-- Sugerencias para Receptor -->
                <div
                  v-if="showReceptorSuggestions && receptorSuggestions.length"
                  class="suggestions-dropdown"
                >
                  <div
                    v-for="suggestion in receptorSuggestions"
                    :key="suggestion.id"
                    class="suggestion-item"
                    @click="selectReceptorSuggestion(suggestion)"
                  >
                    <q-icon name="people" size="1.2rem" color="secondary" />
                    <div class="suggestion-text">
                      <div class="suggestion-name">{{ suggestion.nombre }}</div>
                      <div class="suggestion-cargo">{{ suggestion.cargo }}</div>
                    </div>
                  </div>
                </div>
              </div>

              <!-- Campo Director -->
              <div class="form-field">
                <q-input
                  v-model="searchData.director"
                  label="Director"
                  placeholder="Ingrese el nombre del director"
                  outlined
                  dense
                  class="custom-input"
                  :loading="isSearching"
                  clearable
                  @input="onDirectorChange"
                >
                  <template v-slot:prepend>
                    <q-icon name="admin_panel_settings" color="accent" />
                  </template>
                  <template v-slot:hint>
                    <div class="input-hint">Director responsable del documento</div>
                  </template>
                </q-input>

                <!-- Sugerencias para Director -->
                <div
                  v-if="showDirectorSuggestions && directorSuggestions.length"
                  class="suggestions-dropdown"
                >
                  <div
                    v-for="suggestion in directorSuggestions"
                    :key="suggestion.id"
                    class="suggestion-item"
                    @click="selectDirectorSuggestion(suggestion)"
                  >
                    <q-icon name="admin_panel_settings" size="1.2rem" color="accent" />
                    <div class="suggestion-text">
                      <div class="suggestion-name">{{ suggestion.nombre }}</div>
                      <div class="suggestion-cargo">{{ suggestion.cargo }}</div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <!-- Filtros Adicionales -->
            <div class="additional-filters">
              <h3 class="filters-title">Filtros Adicionales</h3>
              <div class="filters-grid">
                <!-- Filtro por Fecha -->
                <q-input
                  v-model="searchData.fechaDesde"
                  label="Fecha Desde"
                  type="date"
                  outlined
                  dense
                  class="date-input"
                >
                  <template v-slot:prepend>
                    <q-icon name="calendar_today" color="primary" />
                  </template>
                </q-input>

                <q-input
                  v-model="searchData.fechaHasta"
                  label="Fecha Hasta"
                  type="date"
                  outlined
                  dense
                  class="date-input"
                >
                  <template v-slot:prepend>
                    <q-icon name="calendar_today" color="primary" />
                  </template>
                </q-input>

                <!-- Filtro por Tipo -->
                <q-select
                  v-model="searchData.tipoDocumento"
                  :options="tiposDocumento"
                  label="Tipo de Documento"
                  outlined
                  dense
                  clearable
                  class="select-input"
                >
                  <template v-slot:prepend>
                    <q-icon name="description" color="secondary" />
                  </template>
                </q-select>

                <!-- Filtro por Estado -->
                <q-select
                  v-model="searchData.estado"
                  :options="estadosDocumento"
                  label="Estado"
                  outlined
                  dense
                  clearable
                  class="select-input"
                >
                  <template v-slot:prepend>
                    <q-icon name="flag" color="accent" />
                  </template>
                </q-select>
              </div>
            </div>

            <!-- Search Actions -->
            <div class="search-actions">
              <q-btn
                type="button"
                flat
                icon="clear_all"
                label="Limpiar"
                color="grey-7"
                @click="limpiarFormulario"
                class="clear-btn"
                :disabled="isSearching"
              />

              <q-btn
                type="submit"
                :loading="isSearching"
                :disable="!hasSearchCriteria"
                size="lg"
                class="search-btn"
                icon="search"
                no-caps
              >
                <span class="btn-text">Buscar</span>
                <template v-slot:loading>
                  <q-spinner-dots class="on-left" />
                  Buscando...
                </template>
              </q-btn>
            </div>
          </q-form>
        </q-card-section>
      </q-card>
    </div>

    <!-- Results Section -->
    <div v-if="showResults" class="results-section">
      <transition
        appear
        enter-active-class="animated fadeInUp"
        leave-active-class="animated fadeOutDown"
      >
        <q-card v-if="searchResults.length > 0" class="results-card" flat>
          <q-card-section class="results-header">
            <div class="results-header-content">
              <q-icon name="assignment" size="2.5rem" color="primary" />
              <div class="results-title">
                <h3>Resultados de Búsqueda</h3>
                <p class="results-count">{{ searchResults.length }} documento(s) encontrado(s)</p>
              </div>
            </div>

            <!-- Export Options -->
            <div class="export-options">
              <q-btn flat dense icon="download" color="primary" @click="exportResults">
                <q-tooltip>Exportar resultados</q-tooltip>
              </q-btn>
              <q-btn flat dense icon="print" color="secondary" @click="printResults">
                <q-tooltip>Imprimir resultados</q-tooltip>
              </q-btn>
            </div>
          </q-card-section>

          <q-card-section class="results-body">
            <!-- Results Table -->
            <div class="results-table">
              <div v-for="result in paginatedResults" :key="result.id" class="result-item">
                <div class="result-header">
                  <div class="result-info">
                    <h4 class="result-title">{{ result.asunto }}</h4>
                    <div class="result-meta">
                      <span class="meta-item">
                        <q-icon name="confirmation_number" size="1rem" />
                        {{ result.codigo }}
                      </span>
                      <span class="meta-item">
                        <q-icon name="calendar_today" size="1rem" />
                        {{ result.fecha }}
                      </span>
                      <q-badge
                        :color="getEstadoColor(result.estado)"
                        :label="result.estado"
                        class="status-badge"
                      />
                    </div>
                  </div>
                  <q-btn flat dense icon="visibility" color="primary" @click="verDetalle(result)">
                    <q-tooltip>Ver detalle</q-tooltip>
                  </q-btn>
                </div>

                <div class="result-participants">
                  <div class="participant">
                    <q-icon name="person" color="primary" size="1.2rem" />
                    <div class="participant-info">
                      <div class="participant-role">Emisor</div>
                      <div class="participant-name">{{ result.emisor }}</div>
                    </div>
                  </div>

                  <q-icon name="arrow_forward" color="grey-5" size="1.5rem" class="arrow-icon" />

                  <div class="participant">
                    <q-icon name="people" color="secondary" size="1.2rem" />
                    <div class="participant-info">
                      <div class="participant-role">Receptor</div>
                      <div class="participant-name">{{ result.receptor }}</div>
                    </div>
                  </div>

                  <div class="director-info" v-if="result.director">
                    <q-icon name="admin_panel_settings" color="accent" size="1.2rem" />
                    <div class="participant-info">
                      <div class="participant-role">Director</div>
                      <div class="participant-name">{{ result.director }}</div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <!-- Pagination -->
            <div v-if="searchResults.length > itemsPerPage" class="pagination-container">
              <q-pagination
                v-model="currentPage"
                :max="totalPages"
                :max-pages="6"
                direction-links
                boundary-links
                color="primary"
                class="pagination"
              />
            </div>
          </q-card-section>
        </q-card>
      </transition>

      <!-- No Results -->
      <transition
        appear
        enter-active-class="animated fadeInUp"
        leave-active-class="animated fadeOutDown"
      >
        <q-card v-if="searchResults.length === 0 && searchPerformed" class="no-results-card" flat>
          <q-card-section class="no-results-content">
            <div class="no-results-icon">
              <q-icon name="search_off" size="4rem" color="grey-5" />
            </div>
            <h3 class="no-results-title">No se encontraron resultados</h3>
            <p class="no-results-message">
              No hay documentos que coincidan con los criterios de búsqueda especificados.
            </p>
            <div class="no-results-suggestions">
              <h4>Sugerencias:</h4>
              <ul>
                <li>Verifique la ortografía de los nombres ingresados</li>
                <li>Intente con términos de búsqueda más generales</li>
                <li>Revise los filtros de fecha aplicados</li>
                <li>Pruebe diferentes combinaciones de criterios</li>
              </ul>
            </div>
          </q-card-section>
          <q-card-actions class="no-results-actions">
            <q-btn
              flat
              icon="refresh"
              label="Nueva Búsqueda"
              color="primary"
              @click="limpiarFormulario"
            />
          </q-card-actions>
        </q-card>
      </transition>
    </div>

    <!-- Quick Search Tips -->
    <div class="tips-section">
      <q-card class="tips-card" flat>
        <q-card-section>
          <div class="tips-header">
            <q-icon name="lightbulb" size="2rem" color="amber-7" />
            <h3>Consejos de Búsqueda</h3>
          </div>
          <div class="tips-content">
            <div class="tip-item">
              <q-icon name="tips_and_updates" color="primary" />
              <p>Puede buscar usando cualquier combinación de los campos disponibles</p>
            </div>
            <div class="tip-item">
              <q-icon name="tips_and_updates" color="secondary" />
              <p>Use filtros de fecha para acotar los resultados por período</p>
            </div>
            <div class="tip-item">
              <q-icon name="tips_and_updates" color="accent" />
              <p>Las sugerencias automáticas le ayudarán a encontrar nombres exactos</p>
            </div>
          </div>
        </q-card-section>
      </q-card>
    </div>
  </div>
</template>

<script setup>
import { ref, reactive, computed, watch, onMounted } from 'vue'

// Estado reactivo
const searchFormRef = ref(null)
const isSearching = ref(false)
const showResults = ref(false)
const searchPerformed = ref(false)
const searchResults = ref([])
const currentPage = ref(1)
const itemsPerPage = 10

// Estado de sugerencias
const showEmisorSuggestions = ref(false)
const showReceptorSuggestions = ref(false)
const showDirectorSuggestions = ref(false)
const emisorSuggestions = ref([])
const receptorSuggestions = ref([])
const directorSuggestions = ref([])

// Datos del formulario
const searchData = reactive({
  emisor: '',
  receptor: '',
  director: '',
  fechaDesde: '',
  fechaHasta: '',
  tipoDocumento: null,
  estado: null,
})

// Opciones para selects
const tiposDocumento = [
  'Oficio',
  'Memorando',
  'Circular',
  'Resolución',
  'Carta',
  'Informe',
  'Comunicado',
]

const estadosDocumento = ['Pendiente', 'En Proceso', 'Finalizado', 'Archivado', 'Cancelado']

// Datos simulados para sugerencias
const mockPersonas = [
  { id: 1, nombre: 'Dr. Carlos Mendoza', cargo: 'Director Académico' },
  { id: 2, nombre: 'Lic. María González', cargo: 'Coordinadora de Facultad' },
  { id: 3, nombre: 'Ing. Juan Pérez', cargo: 'Jefe de Departamento' },
  { id: 4, nombre: 'Dra. Ana Rodríguez', cargo: 'Decana' },
  { id: 5, nombre: 'Mgtr. Luis Torres', cargo: 'Secretario Académico' },
  { id: 6, nombre: 'Prof. Carmen Silva', cargo: 'Directora de Escuela' },
  { id: 7, nombre: 'Dr. Roberto Vargas', cargo: 'Vicerrector' },
  { id: 8, nombre: 'Lic. Patricia López', cargo: 'Administradora' },
]

// Computed
const hasSearchCriteria = computed(() => {
  return (
    searchData.emisor.trim() ||
    searchData.receptor.trim() ||
    searchData.director.trim() ||
    searchData.fechaDesde ||
    searchData.fechaHasta ||
    searchData.tipoDocumento ||
    searchData.estado
  )
})

const totalPages = computed(() => {
  return Math.ceil(searchResults.value.length / itemsPerPage)
})

const paginatedResults = computed(() => {
  const start = (currentPage.value - 1) * itemsPerPage
  const end = start + itemsPerPage
  return searchResults.value.slice(start, end)
})

// Watchers para cerrar sugerencias
watch(
  () => searchData.emisor,
  () => {
    if (!searchData.emisor) showEmisorSuggestions.value = false
  },
)

watch(
  () => searchData.receptor,
  () => {
    if (!searchData.receptor) showReceptorSuggestions.value = false
  },
)

watch(
  () => searchData.director,
  () => {
    if (!searchData.director) showDirectorSuggestions.value = false
  },
)

// Métodos de sugerencias
const onEmisorChange = () => {
  if (searchData.emisor.length >= 2) {
    emisorSuggestions.value = mockPersonas
      .filter((p) => p.nombre.toLowerCase().includes(searchData.emisor.toLowerCase()))
      .slice(0, 5)
    showEmisorSuggestions.value = emisorSuggestions.value.length > 0
  } else {
    showEmisorSuggestions.value = false
  }
}

const onReceptorChange = () => {
  if (searchData.receptor.length >= 2) {
    receptorSuggestions.value = mockPersonas
      .filter((p) => p.nombre.toLowerCase().includes(searchData.receptor.toLowerCase()))
      .slice(0, 5)
    showReceptorSuggestions.value = receptorSuggestions.value.length > 0
  } else {
    showReceptorSuggestions.value = false
  }
}

const onDirectorChange = () => {
  if (searchData.director.length >= 2) {
    directorSuggestions.value = mockPersonas
      .filter((p) => p.nombre.toLowerCase().includes(searchData.director.toLowerCase()))
      .slice(0, 5)
    showDirectorSuggestions.value = directorSuggestions.value.length > 0
  } else {
    showDirectorSuggestions.value = false
  }
}

const selectEmisorSuggestion = (suggestion) => {
  searchData.emisor = suggestion.nombre
  showEmisorSuggestions.value = false
}

const selectReceptorSuggestion = (suggestion) => {
  searchData.receptor = suggestion.nombre
  showReceptorSuggestions.value = false
}

const selectDirectorSuggestion = (suggestion) => {
  searchData.director = suggestion.nombre
  showDirectorSuggestions.value = false
}

// Métodos principales
const realizarBusqueda = async () => {
  if (!hasSearchCriteria.value) return

  isSearching.value = true
  showResults.value = false
  currentPage.value = 1

  try {
    // Simular llamada a API
    await new Promise((resolve) => setTimeout(resolve, 1500))

    // Generar resultados simulados
    searchResults.value = generateMockResults()
    searchPerformed.value = true
  } catch (error) {
    console.error('Error en búsqueda:', error)
    searchResults.value = []
  } finally {
    isSearching.value = false
    showResults.value = true
  }
}

const generateMockResults = () => {
  const mockResults = []
  const asuntos = [
    'Solicitud de Certificado de Estudios',
    'Aprobación de Plan de Estudios',
    'Convocatoria a Reunión Académica',
    'Informe de Gestión Semestral',
    'Propuesta de Proyecto de Investigación',
    'Modificación de Reglamento Interno',
    'Designación de Comisión Evaluadora',
    'Resultado de Proceso de Selección',
  ]

  const numResults = Math.floor(Math.random() * 20) + 5

  for (let i = 0; i < numResults; i++) {
    mockResults.push({
      id: i + 1,
      codigo: `DOC-2024-${String(Math.floor(Math.random() * 9999) + 1).padStart(4, '0')}`,
      asunto: asuntos[Math.floor(Math.random() * asuntos.length)],
      emisor:
        searchData.emisor || mockPersonas[Math.floor(Math.random() * mockPersonas.length)].nombre,
      receptor:
        searchData.receptor || mockPersonas[Math.floor(Math.random() * mockPersonas.length)].nombre,
      director:
        searchData.director || mockPersonas[Math.floor(Math.random() * mockPersonas.length)].nombre,
      fecha: `${Math.floor(Math.random() * 28) + 1}/${Math.floor(Math.random() * 12) + 1}/2024`,
      estado: estadosDocumento[Math.floor(Math.random() * estadosDocumento.length)],
      tipo: tiposDocumento[Math.floor(Math.random() * tiposDocumento.length)],
    })
  }

  return mockResults
}

const limpiarFormulario = () => {
  Object.keys(searchData).forEach((key) => {
    if (typeof searchData[key] === 'string') {
      searchData[key] = ''
    } else {
      searchData[key] = null
    }
  })
  showResults.value = false
  searchPerformed.value = false
  searchResults.value = []
  showEmisorSuggestions.value = false
  showReceptorSuggestions.value = false
  showDirectorSuggestions.value = false
}

const getEstadoColor = (estado) => {
  const colores = {
    Pendiente: 'orange',
    'En Proceso': 'blue',
    Finalizado: 'green',
    Archivado: 'grey',
    Cancelado: 'red',
  }
  return colores[estado] || 'grey'
}

const verDetalle = (result) => {
  console.log('Ver detalle:', result)
  // Aquí implementarías la lógica para mostrar el detalle
}

const exportResults = () => {
  // Simular exportación
  const data = searchResults.value.map((r) => ({
    Código: r.codigo,
    Asunto: r.asunto,
    Emisor: r.emisor,
    Receptor: r.receptor,
    Director: r.director,
    Fecha: r.fecha,
    Estado: r.estado,
  }))

  const csvContent = [
    Object.keys(data[0]).join(','),
    ...data.map((row) => Object.values(row).join(',')),
  ].join('\n')

  const element = document.createElement('a')
  element.href = 'data:text/csv;charset=utf-8,' + encodeURIComponent(csvContent)
  element.download = 'resultados-busqueda.csv'
  element.click()
}

const printResults = () => {
  window.print()
}

// Lifecycle
onMounted(() => {
  // Inicialización si es necesaria
})
</script>

<style scoped>
.search-container {
  max-width: 1000px;
  margin: 0 auto;
  padding: 2rem;
}

/* Header Section */
.search-header {
  text-align: center;
  margin-bottom: 3rem;
}

.header-content {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 1.5rem;
  margin-bottom: 1rem;
}

.header-title {
  font-size: 2.5rem;
  font-weight: 700;
  color: #1976d2;
  margin: 0;
}

.header-subtitle {
  font-size: 1.2rem;
  color: #666;
  margin: 0;
}

/* Search Form */
.search-form-section {
  margin-bottom: 3rem;
}

.search-card {
  border-radius: 20px;
  box-shadow: 0 12px 40px rgba(0, 0, 0, 0.1);
  border: 1px solid #f0f0f0;
}

.card-header {
  background: linear-gradient(135deg, #1976d2 0%, #1565c0 100%);
  color: white;
  border-radius: 20px 20px 0 0;
  padding: 2rem;
}

.card-header-content {
  display: flex;
  align-items: center;
  gap: 1rem;
  margin-bottom: 0.5rem;
}

.card-header h2 {
  font-size: 1.5rem;
  font-weight: 600;
  margin: 0;
}

.card-description {
  margin: 0;
  opacity: 0.9;
  font-size: 0.95rem;
}

.card-body {
  padding: 2.5rem;
}

.search-form {
  display: flex;
  flex-direction: column;
  gap: 2rem;
}

.form-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
  gap: 1.5rem;
}

.form-field {
  position: relative;
}

.custom-input {
  transition: all 0.3s ease;
}

.custom-input .q-field__control {
  border-radius: 12px;
  min-height: 56px;
}

.custom-input:hover .q-field__control {
  box-shadow: 0 4px 12px rgba(25, 118, 210, 0.15);
}

.input-hint {
  font-size: 0.8rem;
  color: #666;
  margin-top: 0.25rem;
}

/* Suggestions Dropdown */
.suggestions-dropdown {
  position: absolute;
  top: 100%;
  left: 0;
  right: 0;
  background: white;
  border: 1px solid #e0e0e0;
  border-radius: 8px;
  box-shadow: 0 8px 24px rgba(0, 0, 0, 0.15);
  z-index: 1000;
  max-height: 200px;
  overflow-y: auto;
}

.suggestion-item {
  display: flex;
  align-items: center;
  gap: 1rem;
  padding: 1rem;
  cursor: pointer;
  transition: background-color 0.2s ease;
  border-bottom: 1px solid #f5f5f5;
}

.suggestion-item:hover {
  background-color: #f8f9fa;
}

.suggestion-item:last-child {
  border-bottom: none;
}

.suggestion-text {
  flex: 1;
}

.suggestion-name {
  font-weight: 600;
  color: #333;
  font-size: 0.95rem;
}

.suggestion-cargo {
  font-size: 0.8rem;
  color: #666;
  margin-top: 0.25rem;
}

/* Additional Filters */
.additional-filters {
  margin-top: 2rem;
  padding-top: 2rem;
  border-top: 1px solid #e0e0e0;
}

.filters-title {
  font-size: 1.25rem;
  font-weight: 600;
  color: #333;
  margin-bottom: 1.5rem;
  display: flex;
  align-items: center;
  gap: 0.5rem;
}

.filters-title::before {
  content: '';
  width: 4px;
  height: 20px;
  background: linear-gradient(to bottom, #1976d2, #1565c0);
  border-radius: 2px;
}
</style>
