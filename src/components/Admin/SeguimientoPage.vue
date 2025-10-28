<template>
  <div class="main-container">
    <div class="form-wrapper">
      <!-- Header elegante -->
      <div class="header-section">
        <div class="header-icon-wrapper">
          <q-icon name="school" size="4rem" class="header-icon" />
        </div>
        <h1 class="header-title">Seguimiento de Tramite</h1>
        <!-- <p class="header-subtitle"></p> -->
      </div>

      <!-- Form Card con glassmorphism -->
      <q-card class="form-card glassmorphism">
        <q-card-section class="form-body">
          <!-- Número de Trámite -->
          <div class="form-field">
            <q-input
              v-model="formData.numeroTramite"
              label="Número de Trámite"
              placeholder="Ej: 12345"
              outlined
              dense
              class="styled-input"
              :loading="isLoading"
            >
              <template v-slot:prepend>
                <q-icon name="confirmation_number" class="input-icon" />
              </template>
            </q-input>
          </div>

          <!-- DNI -->
          <div class="form-field">
            <q-input
              v-model="formData.dni"
              label="DNI del solicitante"
              placeholder="12345678"
              outlined
              dense
              class="styled-input"
              mask="########"
              :loading="isLoading"
            >
              <template v-slot:prepend>
                <q-icon name="badge" class="input-icon" />
              </template>
            </q-input>
          </div>

          <!-- Submit Button -->
          <div class="form-actions">
            <q-btn
              @click="consultarTramite"
              :loading="isLoading"
              :disable="!isFormValid"
              size="lg"
              class="submit-btn"
              icon="search"
              no-caps
              unelevated
            >
              <span class="btn-text">Consultar Trámite</span>
              <template v-slot:loading>
                <q-spinner-dots class="on-left" />
                Consultando...
              </template>
            </q-btn>
          </div>
        </q-card-section>
      </q-card>
    </div>

    <!-- Modal de Resultados -->
    <q-dialog v-model="showModal" persistent backdrop-filter>
      <q-card class="result-modal">
        <!-- Header del Modal -->
        <q-card-section class="modal-header">
          <div class="modal-header-content">
            <q-icon name="info" size="2rem" class="modal-icon" />
            <h3 class="modal-title">Resultado de Consulta</h3>
          </div>
          <q-btn flat round dense icon="close" class="close-btn" @click="closeModal" />
        </q-card-section>

        <q-separator />

        <!-- Contenido del Modal -->
        <q-card-section class="modal-body">
          <!-- Estado de Error -->
          <div v-if="error" class="error-content">
            <div class="error-icon-wrapper">
              <q-icon name="error_outline" size="3rem" class="error-icon" />
            </div>
            <h4 class="error-title">No encontrado</h4>
            <p class="error-message">{{ error }}</p>
          </div>

          <!-- Estado de Éxito -->
          <div v-else-if="tramiteData" class="success-content">
            <!-- Badge de Estado -->
            <div class="status-section">
              <q-badge
                :color="getStatusColor(tramiteData.estado)"
                :label="tramiteData.estado"
                class="status-badge"
              >
                <q-icon :name="getStatusIcon(tramiteData.estado)" size="1rem" class="q-ml-xs" />
              </q-badge>
            </div>

            <!-- Detalles del Trámite -->
            <div class="details-grid">
              <div class="detail-card">
                <div class="detail-label">Número de Trámite</div>
                <div class="detail-value">{{ tramiteData.numeroTramite }}</div>
              </div>
              <div class="detail-card">
                <div class="detail-label">Tipo de Trámite</div>
                <div class="detail-value">{{ tramiteData.tipoTramite }}</div>
              </div>
              <div class="detail-card">
                <div class="detail-label">Fecha de Inicio</div>
                <div class="detail-value">{{ tramiteData.fechaInicio }}</div>
              </div>
            </div>

            <!-- Barra de Progreso -->
            <div class="progress-section">
              <div class="progress-header">
                <span class="progress-label">Progreso del Trámite</span>
                <span class="progress-percentage">{{ tramiteData.progreso }}%</span>
              </div>
              <q-linear-progress
                :value="tramiteData.progreso / 100"
                size="12px"
                :color="getStatusColor(tramiteData.estado)"
                class="progress-bar"
                rounded
                animation-speed="1000"
              />
            </div>
          </div>
        </q-card-section>

        <q-separator />

        <!-- Footer del Modal -->
        <q-card-actions class="modal-actions">
          <q-btn flat label="Cerrar" class="close-modal-btn" @click="closeModal" no-caps />
        </q-card-actions>
      </q-card>
    </q-dialog>
  </div>
</template>

<script setup>
import { ref, computed, reactive } from 'vue'

// Estado reactivo
const isLoading = ref(false)
const showModal = ref(false)
const tramiteData = ref(null)
const error = ref('')

// Datos del formulario
const formData = reactive({
  numeroTramite: '',
  dni: '',
})

// Computed
const isFormValid = computed(() => {
  return (
    formData.numeroTramite.trim() !== '' &&
    formData.dni.trim() !== '' &&
    formData.dni.length === 8 &&
    /^\d+$/.test(formData.dni)
  )
})

// Métodos
const generateMockData = () => {
  const estados = ['En Proceso', 'Aprobado', 'Pendiente', 'Observado']
  const tipos = ['Certificado de Estudios', 'Constancia de Matrícula', 'Título Profesional']

  const estado = estados[Math.floor(Math.random() * estados.length)]
  const progreso = {
    Pendiente: 25,
    'En Proceso': 60,
    Observado: 40,
    Aprobado: 100,
  }

  return {
    numeroTramite: formData.numeroTramite,
    tipoTramite: tipos[Math.floor(Math.random() * tipos.length)],
    estado: estado,
    fechaInicio: '15/10/2024',
    progreso: progreso[estado] || 50,
  }
}

const consultarTramite = async () => {
  if (!isFormValid.value) return

  isLoading.value = true
  error.value = ''
  tramiteData.value = null

  try {
    await new Promise((resolve) => setTimeout(resolve, 1500))

    // 80% chance de encontrar el trámite
    if (Math.random() > 0.2) {
      tramiteData.value = generateMockData()
    } else {
      error.value = 'No se encontró información para los datos proporcionados'
    }
    showModal.value = true
  } catch {
    error.value = 'Error al consultar el trámite'
    showModal.value = true
  } finally {
    isLoading.value = false
  }
}

const closeModal = () => {
  showModal.value = false
  tramiteData.value = null
  error.value = ''
}

const getStatusColor = (estado) => {
  const colors = {
    Pendiente: 'orange',
    'En Proceso': 'blue',
    Observado: 'amber',
    Aprobado: 'green',
  }
  return colors[estado] || 'grey'
}

const getStatusIcon = (estado) => {
  const icons = {
    Pendiente: 'schedule',
    'En Proceso': 'autorenew',
    Observado: 'warning',
    Aprobado: 'check_circle',
  }
  return icons[estado] || 'help'
}
</script>

<style scoped>
.main-container {
  min-height: 100vh;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 2rem 1rem;
  position: relative;
  overflow: hidden;
}

.main-container::before {
  content: '';
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background-image:
    radial-gradient(circle at 25% 25%, rgba(255, 255, 255, 0.1) 0%, transparent 50%),
    radial-gradient(circle at 75% 75%, rgba(255, 255, 255, 0.1) 0%, transparent 50%);
  pointer-events: none;
}

.form-wrapper {
  width: 100%;
  max-width: 420px;
  position: relative;
  z-index: 1;
}

/* Header Styles */
.header-section {
  text-align: center;
  margin-bottom: 2.5rem;
}

.header-icon-wrapper {
  margin-bottom: 1rem;
}

.header-icon {
  color: rgba(255, 255, 255, 0.9);
  filter: drop-shadow(0 4px 8px rgba(0, 0, 0, 0.2));
}

.header-title {
  font-size: 2.5rem;
  font-weight: 300;
  color: white;
  margin: 0 0 0.5rem 0;
  text-shadow: 0 2px 4px rgba(0, 0, 0, 0.3);
  letter-spacing: -0.02em;
}

.header-subtitle {
  font-size: 1.1rem;
  color: rgba(255, 255, 255, 0.8);
  margin: 0;
  font-weight: 300;
}

/* Glassmorphism Card */
.glassmorphism {
  background: rgba(255, 255, 255, 0.15);
  backdrop-filter: blur(20px);
  border: 1px solid rgba(255, 255, 255, 0.2);
  box-shadow:
    0 20px 40px rgba(0, 0, 0, 0.1),
    inset 0 1px 0 rgba(255, 255, 255, 0.3);
}

.form-card {
  border-radius: 24px;
  overflow: hidden;
}

.form-body {
  padding: 2.5rem;
}

.form-field {
  margin-bottom: 1.5rem;
}

.styled-input {
  margin-bottom: 0;
}

.styled-input :deep(.q-field__control) {
  background: rgba(255, 255, 255, 0.9);
  border-radius: 16px;
  border: 1px solid rgba(255, 255, 255, 0.3);
  backdrop-filter: blur(10px);
  min-height: 56px;
  transition: all 0.3s ease;
}

.styled-input :deep(.q-field__control:hover) {
  background: rgba(255, 255, 255, 0.95);
  box-shadow: 0 8px 24px rgba(0, 0, 0, 0.1);
  transform: translateY(-2px);
}

.styled-input :deep(.q-field__control.q-field__control--focused) {
  background: white;
  box-shadow:
    0 0 0 2px rgba(102, 126, 234, 0.3),
    0 12px 32px rgba(0, 0, 0, 0.15);
  transform: translateY(-3px);
}

.styled-input :deep(.q-field__label) {
  color: #666;
  font-weight: 500;
}

.styled-input :deep(.q-field__native) {
  color: #333;
  font-weight: 500;
}

.input-icon {
  color: #667eea;
}

.form-actions {
  margin-top: 2rem;
  display: flex;
  justify-content: center;
}

.submit-btn {
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  color: white;
  padding: 1rem 3rem;
  border-radius: 50px;
  font-weight: 600;
  min-width: 220px;
  font-size: 1rem;
  box-shadow:
    0 8px 24px rgba(102, 126, 234, 0.4),
    0 4px 12px rgba(0, 0, 0, 0.15);
  transition: all 0.3s ease;
}

.submit-btn:hover {
  transform: translateY(-3px);
  box-shadow:
    0 12px 32px rgba(102, 126, 234, 0.5),
    0 8px 16px rgba(0, 0, 0, 0.2);
}

.submit-btn:active {
  transform: translateY(-1px);
}

.btn-text {
  margin-left: 0.5rem;
}

/* Modal Styles */
.result-modal {
  min-width: 400px;
  max-width: 500px;
  border-radius: 20px;
  box-shadow: 0 24px 48px rgba(0, 0, 0, 0.2);
  background: white;
}

.modal-header {
  background: linear-gradient(135deg, #f8f9fa 0%, #e9ecef 100%);
  padding: 1.5rem;
  display: flex;
  align-items: center;
  justify-content: space-between;
}

.modal-header-content {
  display: flex;
  align-items: center;
  gap: 1rem;
}

.modal-icon {
  color: #667eea;
}

.modal-title {
  font-size: 1.25rem;
  font-weight: 600;
  color: #333;
  margin: 0;
}

.close-btn {
  color: #666;
}

.modal-body {
  padding: 2rem;
}

/* Error State */
.error-content {
  text-align: center;
  padding: 1rem 0;
}

.error-icon-wrapper {
  margin-bottom: 1rem;
}

.error-icon {
  color: #f44336;
}

.error-title {
  font-size: 1.25rem;
  font-weight: 600;
  color: #333;
  margin: 0 0 1rem 0;
}

.error-message {
  color: #666;
  margin: 0;
  line-height: 1.6;
}

/* Success State */
.success-content {
  space-y: 1.5rem;
}

.status-section {
  text-align: center;
  margin-bottom: 1.5rem;
}

.status-badge {
  font-size: 0.9rem;
  padding: 0.5rem 1rem;
  border-radius: 20px;
  font-weight: 600;
  text-transform: uppercase;
  letter-spacing: 0.5px;
}

.details-grid {
  display: grid;
  gap: 1rem;
  margin-bottom: 1.5rem;
}

.detail-card {
  background: #f8f9fa;
  padding: 1rem;
  border-radius: 12px;
  border-left: 4px solid #667eea;
}

.detail-label {
  font-size: 0.75rem;
  color: #666;
  text-transform: uppercase;
  font-weight: 600;
  letter-spacing: 0.5px;
  margin-bottom: 0.25rem;
}

.detail-value {
  font-size: 1rem;
  font-weight: 600;
  color: #333;
}

.progress-section {
  background: #f8f9fa;
  padding: 1.5rem;
  border-radius: 12px;
  margin-bottom: 1rem;
}

.progress-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 1rem;
}

.progress-label {
  font-weight: 600;
  color: #333;
  font-size: 0.9rem;
}

.progress-percentage {
  font-weight: 600;
  color: #667eea;
  font-size: 1rem;
}

.progress-bar {
  border-radius: 6px;
  overflow: hidden;
}

.modal-actions {
  padding: 1rem 1.5rem;
  background: #f8f9fa;
  justify-content: center;
}

.close-modal-btn {
  color: #667eea;
  font-weight: 600;
  padding: 0.75rem 2rem;
  border-radius: 12px;
}

.close-modal-btn:hover {
  background: rgba(102, 126, 234, 0.1);
}

/* Responsive */
@media (max-width: 768px) {
  .main-container {
    padding: 1rem;
  }

  .form-wrapper {
    max-width: 100%;
  }

  .header-title {
    font-size: 2rem;
  }

  .form-body {
    padding: 1.5rem;
  }

  .result-modal {
    min-width: auto;
    margin: 1rem;
  }

  .modal-body {
    padding: 1.5rem;
  }
}

@media (max-width: 480px) {
  .header-title {
    font-size: 1.75rem;
  }

  .submit-btn {
    min-width: 100%;
  }
}
</style>
