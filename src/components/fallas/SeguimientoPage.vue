<template>
  <div class="tramites-container">
    <!-- Header Section -->
    <div class="header-section">
      <div class="header-content">
        <div class="header-icon">
          <q-icon name="school" size="4rem" color="primary" />
        </div>
        <div class="header-text">
          <h1 class="header-title">Consulta de Trámites</h1>
          <p class="header-subtitle">Sistema de Seguimiento Académico</p>
        </div>
      </div>
    </div>

    <!-- Main Form Section -->
    <div class="form-section">
      <q-card class="form-card" flat>
        <q-card-section class="form-header">
          <div class="form-header-content">
            <q-icon name="search" size="2rem" color="primary" />
            <h2>Consultar Estado de Trámite</h2>
          </div>
          <p class="form-description">
            Ingrese los datos solicitados para consultar el estado de su trámite académico
          </p>
        </q-card-section>

        <q-card-section class="form-body">
          <q-form @submit="consultarTramite" ref="formRef" class="consultation-form">
            <!-- Seguimiento Field -->
            <div class="form-field">
              <q-input
                v-model="formData.seguimiento"
                label="Código de Seguimiento"
                placeholder="Ej: SEG-2024-001234"
                :rules="seguimientoRules"
                outlined
                dense
                class="custom-input"
                :loading="isLoading"
                @input="validateSeguimiento"
              >
                <template v-slot:prepend>
                  <q-icon name="qr_code" color="primary" />
                </template>
                <template v-slot:hint>
                  <div class="input-hint">Formato: SEG-YYYY-XXXXXX</div>
                </template>
              </q-input>
            </div>

            <!-- Numero de Tramite Field -->
            <div class="form-field">
              <q-input
                v-model="formData.numeroTramite"
                label="Número de Trámite"
                placeholder="Ingrese el número de trámite"
                :rules="numeroTramiteRules"
                outlined
                dense
                class="custom-input"
                :loading="isLoading"
                @input="validateNumeroTramite"
              >
                <template v-slot:prepend>
                  <q-icon name="confirmation_number" color="secondary" />
                </template>
                <template v-slot:hint>
                  <div class="input-hint">Número proporcionado al iniciar el trámite</div>
                </template>
              </q-input>
            </div>

            <!-- DNI Field -->
            <div class="form-field">
              <q-input
                v-model="formData.dni"
                label="Documento Nacional de Identidad"
                placeholder="12345678"
                :rules="dniRules"
                outlined
                dense
                class="custom-input"
                :loading="isLoading"
                mask="########"
                @input="validateDNI"
              >
                <template v-slot:prepend>
                  <q-icon name="badge" color="accent" />
                </template>
                <template v-slot:hint>
                  <div class="input-hint">Ingrese solo números, sin puntos ni espacios</div>
                </template>
              </q-input>
            </div>

            <!-- Submit Button -->
            <div class="form-actions">
              <q-btn
                type="submit"
                :loading="isLoading"
                :disable="!isFormValid"
                size="lg"
                class="consultation-btn"
                icon="search"
                no-caps
              >
                <span class="btn-text">Consultar Trámite</span>
                <template v-slot:loading>
                  <q-spinner-hourglass class="on-left" />
                  Consultando...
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
        <q-card v-if="tramiteData" class="results-card" flat>
          <q-card-section class="results-header">
            <div class="results-header-content">
              <q-icon
                :name="getStatusIcon(tramiteData.estado)"
                size="2.5rem"
                :color="getStatusColor(tramiteData.estado)"
              />
              <div class="results-title">
                <h3>Resultado de la Consulta</h3>
                <p class="results-subtitle">{{ tramiteData.tipoTramite }}</p>
              </div>
            </div>
          </q-card-section>

          <q-card-section class="results-body">
            <div class="status-badge-container">
              <q-badge
                :color="getStatusColor(tramiteData.estado)"
                :label="tramiteData.estado"
                class="status-badge"
              />
            </div>

            <div class="tramite-details">
              <div class="detail-grid">
                <div class="detail-item">
                  <div class="detail-label">Código de Seguimiento</div>
                  <div class="detail-value">{{ tramiteData.seguimiento }}</div>
                </div>
                <div class="detail-item">
                  <div class="detail-label">Número de Trámite</div>
                  <div class="detail-value">{{ tramiteData.numeroTramite }}</div>
                </div>
                <div class="detail-item">
                  <div class="detail-label">Fecha de Inicio</div>
                  <div class="detail-value">{{ tramiteData.fechaInicio }}</div>
                </div>
                <div class="detail-item">
                  <div class="detail-label">Última Actualización</div>
                  <div class="detail-value">{{ tramiteData.fechaActualizacion }}</div>
                </div>
              </div>

              <div class="progress-section">
                <h4 class="progress-title">Progreso del Trámite</h4>
                <q-linear-progress
                  :value="tramiteData.progreso / 100"
                  size="12px"
                  :color="getStatusColor(tramiteData.estado)"
                  class="progress-bar"
                  rounded
                />
                <div class="progress-text">{{ tramiteData.progreso }}% completado</div>
              </div>

              <div class="observations-section" v-if="tramiteData.observaciones">
                <h4 class="observations-title">Observaciones</h4>
                <p class="observations-text">{{ tramiteData.observaciones }}</p>
              </div>

              <div class="next-steps-section" v-if="tramiteData.proximoPaso">
                <h4 class="next-steps-title">Próximo Paso</h4>
                <div class="next-step-card">
                  <q-icon name="arrow_forward" color="primary" size="1.5rem" />
                  <p class="next-step-text">{{ tramiteData.proximoPaso }}</p>
                </div>
              </div>
            </div>
          </q-card-section>

          <q-card-actions class="results-actions">
            <q-btn flat icon="print" label="Imprimir" color="primary" @click="imprimirTramite" />
            <q-btn
              flat
              icon="download"
              label="Descargar PDF"
              color="secondary"
              @click="descargarPDF"
            />
            <q-btn
              flat
              icon="refresh"
              label="Nueva Consulta"
              color="accent"
              @click="nuevaConsulta"
            />
          </q-card-actions>
        </q-card>
      </transition>

      <!-- Error State -->
      <transition
        appear
        enter-active-class="animated fadeInUp"
        leave-active-class="animated fadeOutDown"
      >
        <q-card v-if="errorMessage" class="error-card" flat>
          <q-card-section class="error-content">
            <div class="error-icon">
              <q-icon name="error_outline" size="3rem" color="negative" />
            </div>
            <h3 class="error-title">Trámite No Encontrado</h3>
            <p class="error-message">{{ errorMessage }}</p>
            <div class="error-suggestions">
              <h4>Sugerencias:</h4>
              <ul>
                <li>Verifique que los datos ingresados sean correctos</li>
                <li>Asegúrese de que el número de trámite esté completo</li>
                <li>Contacte a la oficina de trámites si persiste el problema</li>
              </ul>
            </div>
          </q-card-section>
          <q-card-actions class="error-actions">
            <q-btn
              flat
              icon="refresh"
              label="Intentar Nuevamente"
              color="primary"
              @click="nuevaConsulta"
            />
            <q-btn
              flat
              icon="contact_support"
              label="Contactar Soporte"
              color="secondary"
              @click="contactarSoporte"
            />
          </q-card-actions>
        </q-card>
      </transition>
    </div>

    <!-- Info Section -->
    <div class="info-section">
      <q-card class="info-card" flat>
        <q-card-section>
          <div class="info-content">
            <div class="info-item">
              <q-icon name="schedule" size="2rem" color="primary" />
              <div class="info-text">
                <h4>Horarios de Atención</h4>
                <p>Lunes a Viernes: 8:00 AM - 6:00 PM</p>
              </div>
            </div>
            <div class="info-item">
              <q-icon name="phone" size="2rem" color="secondary" />
              <div class="info-text">
                <h4>Teléfono de Consultas</h4>
                <p>(01) 123-4567 ext. 200</p>
              </div>
            </div>
            <div class="info-item">
              <q-icon name="email" size="2rem" color="accent" />
              <div class="info-text">
                <h4>Email de Soporte</h4>
                <p>tramites@universidad.edu</p>
              </div>
            </div>
          </div>
        </q-card-section>
      </q-card>
    </div>
  </div>
</template>

<script setup>
import { ref, computed, reactive } from 'vue'

// Estado reactivo
const formRef = ref(null)
const isLoading = ref(false)
const showResults = ref(false)
const tramiteData = ref(null)
const errorMessage = ref('')

// Datos del formulario
const formData = reactive({
  seguimiento: '',
  numeroTramite: '',
  dni: '',
})

// Reglas de validación
const seguimientoRules = [
  (val) => !!val || 'El código de seguimiento es requerido',
  (val) => /^SEG-\d{4}-\d{6}$/.test(val) || 'Formato incorrecto (SEG-YYYY-XXXXXX)',
]

const numeroTramiteRules = [
  (val) => !!val || 'El número de trámite es requerido',
  (val) => val.length >= 5 || 'El número debe tener al menos 5 caracteres',
  (val) => /^\d+$/.test(val) || 'Solo se permiten números',
]

const dniRules = [
  (val) => !!val || 'El DNI es requerido',
  (val) => /^\d{8}$/.test(val) || 'El DNI debe tener exactamente 8 dígitos',
]

// Computed
const isFormValid = computed(() => {
  return (
    formData.seguimiento &&
    formData.numeroTramite &&
    formData.dni &&
    /^SEG-\d{4}-\d{6}$/.test(formData.seguimiento) &&
    /^\d+$/.test(formData.numeroTramite) &&
    /^\d{8}$/.test(formData.dni)
  )
})

// Métodos de validación
const validateSeguimiento = () => {
  // Auto-formatear el código
  let value = formData.seguimiento.toUpperCase().replace(/[^A-Z0-9-]/g, '')
  if (value.length > 3 && !value.startsWith('SEG-')) {
    value = 'SEG-' + value.substring(3)
  }
  formData.seguimiento = value
}

const validateNumeroTramite = () => {
  // Solo números
  formData.numeroTramite = formData.numeroTramite.replace(/\D/g, '')
}

const validateDNI = () => {
  // Solo números y máximo 8 dígitos
  formData.dni = formData.dni.replace(/\D/g, '').substring(0, 8)
}

// Métodos principales
const consultarTramite = async () => {
  isLoading.value = true
  showResults.value = false
  tramiteData.value = null
  errorMessage.value = ''

  try {
    // Simulación de API call
    await new Promise((resolve) => setTimeout(resolve, 2000))

    // Simulación de datos de respuesta
    const mockData = generateMockTramiteData()

    if (mockData) {
      tramiteData.value = mockData
    } else {
      errorMessage.value =
        'No se encontró información para los datos proporcionados. Verifique que la información sea correcta.'
    }
  } catch {
    errorMessage.value = 'Error al consultar el trámite. Inténtelo nuevamente más tarde.'
  } finally {
    isLoading.value = false
    showResults.value = true
  }
}

const generateMockTramiteData = () => {
  // Simulación de diferentes estados
  const estados = ['En Proceso', 'Aprobado', 'Pendiente', 'Requiere Documentos']
  const tipos = [
    'Certificado de Estudios',
    'Constancia de Matrícula',
    'Título Profesional',
    'Traslado Externo',
  ]

  const estado = estados[Math.floor(Math.random() * estados.length)]

  return {
    seguimiento: formData.seguimiento,
    numeroTramite: formData.numeroTramite,
    tipoTramite: tipos[Math.floor(Math.random() * tipos.length)],
    estado: estado,
    fechaInicio: '15/10/2024',
    fechaActualizacion: '22/10/2024',
    progreso: getProgresoByEstado(estado),
    observaciones: getObservacionesByEstado(estado),
    proximoPaso: getProximoPasoByEstado(estado),
  }
}

const getProgresoByEstado = (estado) => {
  const progreso = {
    Pendiente: 25,
    'En Proceso': 60,
    'Requiere Documentos': 40,
    Aprobado: 100,
  }
  return progreso[estado] || 50
}

const getObservacionesByEstado = (estado) => {
  const observaciones = {
    Pendiente: 'Su trámite se encuentra en cola de revisión. Tiempo estimado: 3-5 días hábiles.',
    'En Proceso': 'Su trámite está siendo procesado por el área correspondiente.',
    'Requiere Documentos': 'Faltan documentos por presentar. Revisar lista de requisitos.',
    Aprobado: 'Su trámite ha sido aprobado exitosamente. Puede recoger su documento.',
  }
  return observaciones[estado] || ''
}

const getProximoPasoByEstado = (estado) => {
  const pasos = {
    Pendiente: 'Esperar revisión inicial del área académica',
    'En Proceso': 'Revisión de documentación por parte del coordinador',
    'Requiere Documentos': 'Presentar documentos faltantes en ventanilla de trámites',
    Aprobado: 'Recoger documento en horario de atención con DNI original',
  }
  return pasos[estado] || ''
}

const getStatusColor = (estado) => {
  const colores = {
    Pendiente: 'orange',
    'En Proceso': 'blue',
    'Requiere Documentos': 'amber',
    Aprobado: 'green',
  }
  return colores[estado] || 'grey'
}

const getStatusIcon = (estado) => {
  const iconos = {
    Pendiente: 'schedule',
    'En Proceso': 'autorenew',
    'Requiere Documentos': 'warning',
    Aprobado: 'check_circle',
  }
  return iconos[estado] || 'help'
}

// Acciones de resultados
const imprimirTramite = () => {
  window.print()
}

const descargarPDF = () => {
  // Simulación de descarga
  const element = document.createElement('a')
  element.href =
    'data:text/plain;charset=utf-8,' +
    encodeURIComponent('Consulta de Trámite - ' + formData.seguimiento)
  element.download = `tramite-${formData.seguimiento}.txt`
  element.style.display = 'none'
  document.body.appendChild(element)
  element.click()
  document.body.removeChild(element)
}

const nuevaConsulta = () => {
  showResults.value = false
  tramiteData.value = null
  errorMessage.value = ''
  formData.seguimiento = ''
  formData.numeroTramite = ''
  formData.dni = ''
  formRef.value?.resetValidation()
}

const contactarSoporte = () => {
  window.open('mailto:tramites@universidad.edu?subject=Consulta sobre trámite', '_blank')
}
</script>

<style scoped>
.tramites-container {
  max-width: 900px;
  margin: 0 auto;
  padding: 2rem;
}

/* Header Section */
.header-section {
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

/* Form Section */
.form-section {
  margin-bottom: 3rem;
}

.form-card {
  border-radius: 20px;
  box-shadow: 0 12px 40px rgba(0, 0, 0, 0.1);
  border: 1px solid #f0f0f0;
}

.form-header {
  background: linear-gradient(135deg, #1976d2 0%, #1565c0 100%);
  color: white;
  border-radius: 20px 20px 0 0;
  padding: 2rem;
}

.form-header-content {
  display: flex;
  align-items: center;
  gap: 1rem;
  margin-bottom: 0.5rem;
}

.form-header h2 {
  font-size: 1.5rem;
  font-weight: 600;
  margin: 0;
}

.form-description {
  margin: 0;
  opacity: 0.9;
  font-size: 0.95rem;
}

.form-body {
  padding: 2.5rem;
}

.consultation-form {
  display: flex;
  flex-direction: column;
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

.form-actions {
  margin-top: 1rem;
  display: flex;
  justify-content: center;
}

.consultation-btn {
  background: linear-gradient(135deg, #1976d2 0%, #1565c0 100%);
  color: white;
  padding: 1rem 3rem;
  border-radius: 50px;
  font-weight: 600;
  min-width: 200px;
  transition: all 0.3s ease;
  box-shadow: 0 8px 25px rgba(25, 118, 210, 0.3);
}

.consultation-btn:hover {
  transform: translateY(-2px);
  box-shadow: 0 12px 35px rgba(25, 118, 210, 0.4);
}

.consultation-btn:disabled {
  opacity: 0.6;
  transform: none;
  box-shadow: none;
}

.btn-text {
  margin-left: 0.5rem;
}

/* Results Section */
.results-section {
  margin-bottom: 3rem;
}

.results-card {
  border-radius: 20px;
  box-shadow: 0 12px 40px rgba(0, 0, 0, 0.1);
  border: 1px solid #f0f0f0;
  overflow: hidden;
}

.results-header {
  background: linear-gradient(135deg, #f8f9fa 0%, #e9ecef 100%);
  padding: 2rem;
}

.results-header-content {
  display: flex;
  align-items: center;
  gap: 1.5rem;
}

.results-title h3 {
  font-size: 1.5rem;
  font-weight: 600;
  color: #1976d2;
  margin: 0;
}

.results-subtitle {
  color: #666;
  margin: 0.25rem 0 0 0;
  font-size: 0.95rem;
}

.results-body {
  padding: 2rem;
}

.status-badge-container {
  text-align: center;
  margin-bottom: 2rem;
}

.status-badge {
  font-size: 1rem;
  padding: 0.75rem 1.5rem;
  border-radius: 25px;
  font-weight: 600;
  text-transform: uppercase;
  letter-spacing: 0.5px;
}

.tramite-details {
  margin-top: 2rem;
}

.detail-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
  gap: 1.5rem;
  margin-bottom: 2rem;
}

.detail-item {
  background: #f8f9fa;
  padding: 1.25rem;
  border-radius: 12px;
  border-left: 4px solid #1976d2;
}

.detail-label {
  font-size: 0.8rem;
  color: #666;
  text-transform: uppercase;
  font-weight: 600;
  letter-spacing: 0.5px;
  margin-bottom: 0.5rem;
}

.detail-value {
  font-size: 1.1rem;
  font-weight: 600;
  color: #333;
}

.progress-section {
  margin: 2rem 0;
  padding: 1.5rem;
  background: #f8f9fa;
  border-radius: 12px;
}

.progress-title {
  font-size: 1.1rem;
  font-weight: 600;
  color: #333;
  margin-bottom: 1rem;
}

.progress-bar {
  margin-bottom: 0.5rem;
}

.progress-text {
  font-size: 0.9rem;
  color: #666;
  text-align: center;
}

.observations-section,
.next-steps-section {
  margin: 2rem 0;
  padding: 1.5rem;
  background: #f8f9fa;
  border-radius: 12px;
}

.observations-title,
.next-steps-title {
  font-size: 1.1rem;
  font-weight: 600;
  color: #333;
  margin-bottom: 1rem;
}

.observations-text {
  color: #666;
  line-height: 1.6;
  margin: 0;
}

.next-step-card {
  display: flex;
  align-items: center;
  gap: 1rem;
  padding: 1rem;
  background: white;
  border-radius: 8px;
  border-left: 4px solid #1976d2;
}

.next-step-text {
  color: #666;
  line-height: 1.6;
  margin: 0;
  flex: 1;
}

.results-actions {
  background: #f8f9fa;
  padding: 1.5rem 2rem;
  gap: 1rem;
}

/* Error Card */
.error-card {
  border-radius: 20px;
  box-shadow: 0 12px 40px rgba(244, 67, 54, 0.1);
  border: 1px solid #ffcdd2;
  overflow: hidden;
}

.error-content {
  text-align: center;
  padding: 3rem 2rem;
}

.error-icon {
  margin-bottom: 1rem;
}

.error-title {
  font-size: 1.5rem;
  font-weight: 600;
  color: #d32f2f;
  margin-bottom: 1rem;
}

.error-message {
  color: #666;
  font-size: 1.1rem;
  line-height: 1.6;
  margin-bottom: 2rem;
}

.error-suggestions {
  text-align: left;
  max-width: 400px;
  margin: 0 auto;
}

.error-suggestions h4 {
  color: #d32f2f;
  margin-bottom: 1rem;
}

.error-suggestions ul {
  color: #666;
  line-height: 1.6;
}

.error-suggestions li {
  margin-bottom: 0.5rem;
}

.error-actions {
  background: #ffebee;
  padding: 1.5rem 2rem;
  gap: 1rem;
}

/* Info Section */
.info-section {
  margin-top: 3rem;
}

.info-card {
  border-radius: 16px;
  background: linear-gradient(135deg, #f8f9fa 0%, #e9ecef 100%);
  border: 1px solid #dee2e6;
}

.info-content {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
  gap: 2rem;
  padding: 1rem;
}

.info-item {
  display: flex;
  align-items: center;
  gap: 1rem;
  padding: 1rem;
}

.info-text h4 {
  font-size: 1rem;
  font-weight: 600;
  color: #333;
  margin: 0 0 0.25rem 0;
}

.info-text p {
  color: #666;
  margin: 0;
  font-size: 0.9rem;
}

/* Animations */
@keyframes fadeInUp {
  from {
    opacity: 0;
    transform: translateY(30px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

@keyframes fadeOutDown {
  from {
    opacity: 1;
    transform: translateY(0);
  }
  to {
    opacity: 0;
    transform: translateY(30px);
  }
}

.animated {
  animation-duration: 0.6s;
  animation-fill-mode: forwards;
}

.fadeInUp {
  animation-name: fadeInUp;
}

.fadeOutDown {
  animation-name: fadeOutDown;
}

/* Responsive */
@media (max-width: 768px) {
  .tramites-container {
    padding: 1rem;
  }

  .header-content {
    flex-direction: column;
    text-align: center;
  }

  .header-title {
    font-size: 2rem;
  }

  .form-body {
    padding: 1.5rem;
  }

  .results-body {
    padding: 1.5rem;
  }

  .detail-grid {
    grid-template-columns: 1fr;
  }

  .info-content {
    grid-template-columns: 1fr;
  }

  .consultation-btn {
    min-width: auto;
    width: 100%;
  }
}

@media (max-width: 480px) {
  .header-title {
    font-size: 1.75rem;
  }

  .form-body,
  .results-body {
    padding: 1rem;
  }

  .form-header {
    padding: 1.5rem;
  }
}
</style>
