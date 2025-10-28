<template>
  <q-page class="contact-page">
    <!-- Hero Section -->
    <div class="hero-section">
      <div class="hero-content">
        <div class="hero-decoration"></div>
        <h1 class="hero-title">{{ contactInfo.title }}</h1>
        <p class="hero-subtitle">{{ contactInfo.subtitle }}</p>
        <div class="hero-stats">
          <div class="stat-item">
            <q-icon name="schedule" size="24px" />
            <span>Respuesta en 24h</span>
          </div>
          <div class="stat-item">
            <q-icon name="verified" size="24px" />
            <span>Soporte 6 días</span>
          </div>
          <div class="stat-item">
            <q-icon name="support_agent" size="24px" />
            <span>Atención personalizada</span>
          </div>
        </div>
      </div>
    </div>

    <div class="main-content">
      <div class="container">
        <div class="contact-grid">
          <!-- Panel de Información -->
          <div class="info-panel">
            <!-- Información de Contacto -->
            <div class="contact-card glass-card">
              <div class="card-header">
                <div class="header-icon">
                  <q-icon name="contact_support" size="32px" />
                </div>
                <h3>Información de Contacto</h3>
              </div>

              <div class="contact-items">
                <div class="contact-item" v-for="item in contactItems" :key="item.type">
                  <div class="item-icon" :class="`bg-${item.color}`">
                    <q-icon :name="item.icon" size="20px" color="white" />
                  </div>
                  <div class="item-content">
                    <h4>{{ item.label }}</h4>
                    <p v-if="Array.isArray(item.value)">
                      <span v-for="val in item.value" :key="val" class="schedule-line">
                        {{ val }}
                      </span>
                    </p>
                    <p v-else>{{ item.value }}</p>
                  </div>
                </div>
              </div>
            </div>

            <!-- Redes Sociales -->
            <div class="social-card glass-card">
              <div class="card-header">
                <div class="header-icon bg-gradient-social">
                  <q-icon name="share" size="32px" color="white" />
                </div>
                <h3>Síguenos</h3>
              </div>

              <div class="social-buttons">
                <q-btn
                  v-for="social in contactInfo.socialMedia"
                  :key="social.name"
                  :icon="social.icon"
                  :style="{ background: social.gradient }"
                  round
                  size="lg"
                  :href="social.url"
                  target="_blank"
                  class="social-btn"
                >
                  <q-tooltip :delay="300">{{ social.name }}</q-tooltip>
                </q-btn>
              </div>
            </div>

            <!-- Quick Actions -->
            <div class="quick-actions glass-card">
              <div class="card-header">
                <div class="header-icon bg-gradient-primary">
                  <q-icon name="flash_on" size="32px" color="white" />
                </div>
                <h3>Acciones Rápidas</h3>
              </div>

              <div class="action-buttons">
                <q-btn
                  class="action-btn"
                  icon="phone"
                  label="Llamar Ahora"
                  color="green"
                  size="md"
                  :href="`tel:${contactInfo.phone}`"
                />
                <q-btn
                  class="action-btn"
                  icon="email"
                  label="Email Directo"
                  color="blue"
                  size="md"
                  :href="`mailto:${contactInfo.email}`"
                />
                <q-btn
                  class="action-btn"
                  icon="directions"
                  label="Cómo Llegar"
                  color="red"
                  size="md"
                  @click="openMaps"
                />
              </div>
            </div>
          </div>

          <!-- Formulario de Contacto -->
          <div class="form-panel">
            <div class="form-card glass-card">
              <div class="card-header">
                <div class="header-icon bg-gradient-primary">
                  <q-icon name="send" size="32px" color="white" />
                </div>
                <div>
                  <h3>Envíanos un Mensaje</h3>
                  <p>Completa el formulario y te responderemos pronto</p>
                </div>
              </div>

              <!-- FORMULARIO CORREGIDO -->
              <q-form @submit="submitForm" class="contact-form" ref="contactForm">
                <div class="form-row">
                  <div class="form-group">
                    <q-input
                      v-model="form.name"
                      label="Nombre completo *"
                      outlined
                      dense
                      class="modern-input"
                      :rules="[(val) => !!val || 'Campo requerido']"
                      lazy-rules
                    >
                      <template v-slot:prepend>
                        <q-icon name="person" color="primary" />
                      </template>
                    </q-input>
                  </div>

                  <div class="form-group">
                    <q-input
                      v-model="form.email"
                      label="Correo electrónico *"
                      type="email"
                      outlined
                      dense
                      class="modern-input"
                      :rules="emailRules"
                      lazy-rules
                    >
                      <template v-slot:prepend>
                        <q-icon name="alternate_email" color="primary" />
                      </template>
                    </q-input>
                  </div>
                </div>

                <div class="form-row">
                  <div class="form-group">
                    <q-input
                      v-model="form.phone"
                      label="Teléfono (opcional)"
                      outlined
                      dense
                      class="modern-input"
                      mask="(###) ###-####"
                    >
                      <template v-slot:prepend>
                        <q-icon name="phone" color="primary" />
                      </template>
                    </q-input>
                  </div>

                  <div class="form-group">
                    <q-select
                      v-model="form.subject"
                      :options="subjectOptions"
                      label="Asunto *"
                      outlined
                      dense
                      class="modern-input"
                      :rules="[(val) => !!val || 'Campo requerido']"
                      lazy-rules
                    >
                      <template v-slot:prepend>
                        <q-icon name="label" color="primary" />
                      </template>
                    </q-select>
                  </div>
                </div>

                <div class="form-group">
                  <q-input
                    v-model="form.message"
                    label="Tu mensaje *"
                    type="textarea"
                    rows="4"
                    outlined
                    class="modern-input"
                    :rules="[
                      (val) => !!val || 'Campo requerido',
                      (val) => val.length >= 10 || 'Mínimo 10 caracteres',
                    ]"
                    lazy-rules
                    counter
                    maxlength="500"
                  >
                    <template v-slot:prepend>
                      <q-icon name="chat_bubble" color="primary" />
                    </template>
                  </q-input>
                </div>

                <div class="form-group">
                  <q-checkbox
                    v-model="form.acceptTerms"
                    color="primary"
                    :rules="[(val) => !!val || 'Debes aceptar los términos']"
                    lazy-rules
                  >
                    <span class="terms-text">
                      Acepto los
                      <a href="#" class="terms-link" @click.prevent="showTerms">
                        términos y condiciones
                      </a>
                      y política de privacidad
                    </span>
                  </q-checkbox>
                </div>

                <!-- BOTONES DE ACCIÓN CORREGIDOS -->
                <div class="form-actions">
                  <q-btn
                    type="submit"
                    label="Enviar Mensaje"
                    icon="send"
                    size="lg"
                    class="submit-btn"
                    :loading="isSubmitting"
                    :disable="isSubmitting || !canSubmit"
                    color="primary"
                    unelevated
                  >
                    <template v-slot:loading>
                      <q-spinner-hourglass class="on-left" />
                      Enviando...
                    </template>
                  </q-btn>

                  <q-btn
                    label="Limpiar"
                    icon="refresh"
                    color="grey-6"
                    outline
                    size="lg"
                    class="clear-btn"
                    @click="clearForm"
                    :disable="isSubmitting"
                  />
                </div>

                <!-- Botón de prueba adicional por si acaso -->
                <div class="test-actions" v-if="showDebug">
                  <q-btn
                    label="🚀 ENVIAR (Prueba)"
                    color="positive"
                    @click="submitForm"
                    :disable="isSubmitting"
                    class="q-mt-md"
                  />
                </div>
              </q-form>
            </div>
          </div>
        </div>

        <!-- Mapa Mejorado -->
        <div class="map-section">
          <div class="map-card glass-card">
            <div class="card-header">
              <div class="header-icon bg-gradient-location">
                <q-icon name="place" size="32px" color="white" />
              </div>
              <div>
                <h3>Nuestra Ubicación</h3>
                <p>{{ contactInfo.address }}</p>
              </div>
            </div>

            <div class="map-container">
              <div class="map-placeholder">
                <div class="map-content">
                  <q-icon name="map" size="64px" color="primary" />
                  <h4>Mapa Interactivo</h4>
                  <p>Integración con Google Maps o Mapbox</p>
                  <q-btn
                    label="Ver en Google Maps"
                    icon="launch"
                    color="primary"
                    outline
                    @click="openMaps"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>

    <!-- Dialog para términos -->
    <q-dialog v-model="showTermsDialog" persistent>
      <q-card style="min-width: 350px">
        <q-card-section>
          <div class="text-h6">Términos y Condiciones</div>
        </q-card-section>
        <q-card-section class="q-pt-none">
          Al usar este formulario, aceptas que procesemos tu información personal de acuerdo con
          nuestra política de privacidad. Tus datos serán utilizados únicamente para responder a tu
          consulta y no serán compartidos con terceros sin tu consentimiento.
        </q-card-section>
        <q-card-actions align="right">
          <q-btn flat label="Cerrar" color="primary" v-close-popup />
        </q-card-actions>
      </q-card>
    </q-dialog>
  </q-page>
</template>

<script setup>
import { ref, reactive, computed } from 'vue'
import { useQuasar } from 'quasar'

const $q = useQuasar()

// Refs
const contactForm = ref(null)
const showDebug = ref(false) // Cambia a true si quieres ver el botón de prueba

// Variables Estáticas Mejoradas
const contactInfo = reactive({
  title: 'Hablemos',
  subtitle:
    'Estamos aquí para convertir tus ideas en realidad. Conectemos y creemos algo increíble juntos.',
  address: 'Av. Innovación 123, Tech District, Ciudad 12345',
  phone: '+1 (555) 123-4567',
  email: 'hola@miempresa.com',
  schedule: ['Lun - Vie: 9:00 AM - 6:00 PM', 'Sábados: 10:00 AM - 2:00 PM', 'Domingos: Cerrado'],
  socialMedia: [
    {
      name: 'Facebook',
      icon: 'fab fa-facebook-f',
      gradient: 'linear-gradient(135deg, #1877f2, #42a5f5)',
      url: 'https://facebook.com/miempresa',
    },
    {
      name: 'Instagram',
      icon: 'fab fa-instagram',
      gradient: 'linear-gradient(135deg, #e1306c, #fd1d1d, #fcb045)',
      url: 'https://instagram.com/miempresa',
    },
    {
      name: 'Twitter',
      icon: 'fab fa-twitter',
      gradient: 'linear-gradient(135deg, #1da1f2, #0d8bf0)',
      url: 'https://twitter.com/miempresa',
    },
    {
      name: 'LinkedIn',
      icon: 'fab fa-linkedin-in',
      gradient: 'linear-gradient(135deg, #0077b5, #00a0dc)',
      url: 'https://linkedin.com/company/miempresa',
    },
  ],
})

// Items de contacto organizados
const contactItems = computed(() => [
  {
    type: 'address',
    icon: 'location_on',
    label: 'Dirección',
    value: contactInfo.address,
    color: 'red',
  },
  {
    type: 'phone',
    icon: 'phone',
    label: 'Teléfono',
    value: contactInfo.phone,
    color: 'green',
  },
  {
    type: 'email',
    icon: 'alternate_email',
    label: 'Email',
    value: contactInfo.email,
    color: 'blue',
  },
  {
    type: 'schedule',
    icon: 'schedule',
    label: 'Horarios',
    value: contactInfo.schedule,
    color: 'purple',
  },
])

// Variables del formulario
const form = reactive({
  name: '',
  email: '',
  phone: '',
  subject: null,
  message: '',
  acceptTerms: false,
})

const isSubmitting = ref(false)
const showTermsDialog = ref(false)

const subjectOptions = [
  'Consulta General',
  'Soporte Técnico',
  'Ventas y Cotizaciones',
  'Colaboración Empresarial',
  'Sugerencias y Mejoras',
  'Reclamos y Quejas',
  'Recursos Humanos',
  'Otro Tema',
]

const emailRules = [
  (val) => !!val || 'El email es requerido',
  (val) => /.+@.+\..+/.test(val) || 'Formato de email inválido',
]

// Computed para validar si se puede enviar
const canSubmit = computed(() => {
  return (
    form.name.trim() &&
    form.email.trim() &&
    /.+@.+\..+/.test(form.email) &&
    form.subject &&
    form.message.trim().length >= 10 &&
    form.acceptTerms
  )
})

// Funciones
const submitForm = async () => {
  console.log('🚀 submitForm llamado')
  console.log('📋 Datos del formulario:', form)
  console.log('✅ Puede enviar:', canSubmit.value)

  // Validar formulario manualmente si es necesario
  if (!canSubmit.value) {
    $q.notify({
      type: 'warning',
      message: '⚠️ Completa todos los campos requeridos',
      position: 'top',
    })
    return
  }

  isSubmitting.value = true

  try {
    console.log('📤 Enviando mensaje...')

    // Simular envío del formulario
    await new Promise((resolve) => setTimeout(resolve, 2500))

    $q.notify({
      type: 'positive',
      message: '¡Mensaje enviado exitosamente! 🎉',
      caption: 'Te responderemos en las próximas 24 horas',
      icon: 'check_circle',
      position: 'top',
      timeout: 4000,
      actions: [{ label: 'Cerrar', color: 'white', handler: () => {} }],
    })

    clearForm()
    console.log('✅ Mensaje enviado correctamente')
  } catch (error) {
    console.error('❌ Error al enviar:', error)
    $q.notify({
      type: 'negative',
      message: 'Error al enviar el mensaje 😞',
      caption: 'Por favor intenta nuevamente',
      icon: 'error',
      position: 'top',
      timeout: 4000,
    })
  } finally {
    isSubmitting.value = false
  }
}

const clearForm = () => {
  console.log('🧹 Limpiando formulario')
  Object.assign(form, {
    name: '',
    email: '',
    phone: '',
    subject: null,
    message: '',
    acceptTerms: false,
  })
}

const showTerms = () => {
  showTermsDialog.value = true
}

const openMaps = () => {
  const address = encodeURIComponent(contactInfo.address)
  window.open(`https://www.google.com/maps/search/?api=1&query=${address}`, '_blank')
}

// Debug - quitar en producción
console.log('🔧 Componente de contacto cargado')

defineExpose({
  clearForm,
  contactInfo,
})
</script>

<style scoped>
/* Variables CSS */
:root {
  --primary-gradient: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  --secondary-gradient: linear-gradient(135deg, #f093fb 0%, #f5576c 100%);
  --success-gradient: linear-gradient(135deg, #4facfe 0%, #00f2fe 100%);
  --glass-bg: rgba(255, 255, 255, 0.1);
  --glass-border: rgba(255, 255, 255, 0.2);
  --shadow-light: 0 8px 32px rgba(31, 38, 135, 0.15);
  --shadow-heavy: 0 12px 40px rgba(31, 38, 135, 0.25);
}

/* Layout Principal */
.contact-page {
  min-height: 100vh;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 50%, #f093fb 100%);
  position: relative;
  overflow-x: hidden;
}

/* Hero Section */
.hero-section {
  padding: 80px 0 60px;
  text-align: center;
  position: relative;
}

.hero-content {
  max-width: 800px;
  margin: 0 auto;
  padding: 0 20px;
  position: relative;
}

.hero-decoration {
  position: absolute;
  top: -40px;
  left: 50%;
  transform: translateX(-50%);
  width: 100px;
  height: 4px;
  background: linear-gradient(90deg, transparent, rgba(255, 255, 255, 0.8), transparent);
  border-radius: 2px;
}

.hero-title {
  font-size: 4rem;
  font-weight: 700;
  color: white;
  margin-bottom: 20px;
  text-shadow: 0 4px 20px rgba(0, 0, 0, 0.3);
  letter-spacing: -2px;
}

.hero-subtitle {
  font-size: 1.3rem;
  color: rgba(255, 255, 255, 0.9);
  margin-bottom: 40px;
  line-height: 1.6;
  font-weight: 300;
}

.hero-stats {
  display: flex;
  justify-content: center;
  gap: 40px;
  flex-wrap: wrap;
}

.stat-item {
  display: flex;
  align-items: center;
  gap: 10px;
  color: rgba(255, 255, 255, 0.9);
  font-weight: 500;
}

/* Contenido Principal */
.main-content {
  background: #f8fafc;
  border-radius: 30px 30px 0 0;
  margin-top: 40px;
  min-height: calc(100vh - 200px);
  position: relative;
  z-index: 2;
}

.container {
  max-width: 1400px;
  margin: 0 auto;
  padding: 60px 20px;
}

.contact-grid {
  display: grid;
  grid-template-columns: 400px 1fr;
  gap: 40px;
  margin-bottom: 60px;
}

/* Panel de Información */
.info-panel {
  display: flex;
  flex-direction: column;
  gap: 24px;
}

/* Tarjetas con efecto cristal */
.glass-card {
  background: rgba(255, 255, 255, 0.95);
  backdrop-filter: blur(20px);
  border-radius: 24px;
  border: 1px solid var(--glass-border);
  box-shadow: var(--shadow-light);
  transition: all 0.4s cubic-bezier(0.25, 0.8, 0.25, 1);
  overflow: hidden;
}

.glass-card:hover {
  transform: translateY(-8px);
  box-shadow: var(--shadow-heavy);
}

/* Headers de tarjetas */
.card-header {
  padding: 32px 32px 24px;
  display: flex;
  align-items: center;
  gap: 16px;
  border-bottom: 1px solid rgba(0, 0, 0, 0.05);
}

.header-icon {
  width: 56px;
  height: 56px;
  border-radius: 16px;
  display: flex;
  align-items: center;
  justify-content: center;
  background: var(--primary-gradient);
  box-shadow: 0 4px 16px rgba(102, 126, 234, 0.3);
  flex-shrink: 0;
}

.bg-gradient-primary {
  background: var(--primary-gradient);
}

.bg-gradient-social {
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
}

.bg-gradient-location {
  background: linear-gradient(135deg, #ff6b6b 0%, #ee5a52 100%);
}

.card-header h3 {
  margin: 0;
  font-size: 1.5rem;
  font-weight: 600;
  color: #2d3748;
}

.card-header p {
  margin: 4px 0 0;
  color: #64748b;
  font-size: 0.95rem;
}

/* Items de contacto */
.contact-items {
  padding: 0 32px 32px;
}

.contact-item {
  display: flex;
  align-items: flex-start;
  gap: 16px;
  padding: 20px 0;
  border-bottom: 1px solid rgba(0, 0, 0, 0.05);
}

.contact-item:last-child {
  border-bottom: none;
}

.item-icon {
  width: 44px;
  height: 44px;
  border-radius: 12px;
  display: flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
}

.bg-red {
  background: linear-gradient(135deg, #ff6b6b, #ee5a52);
}
.bg-green {
  background: linear-gradient(135deg, #51cf66, #40c057);
}
.bg-blue {
  background: linear-gradient(135deg, #4dabf7, #339af0);
}
.bg-purple {
  background: linear-gradient(135deg, #9775fa, #845ef7);
}

.item-content h4 {
  margin: 0 0 4px;
  font-size: 1.1rem;
  font-weight: 600;
  color: #2d3748;
}

.item-content p {
  margin: 0;
  color: #64748b;
  line-height: 1.5;
}

.schedule-line {
  display: block;
  margin-bottom: 2px;
}

/* Redes sociales */
.social-buttons {
  padding: 0 32px 32px;
  display: flex;
  gap: 16px;
  flex-wrap: wrap;
}

.social-btn {
  border: none;
  box-shadow: 0 4px 16px rgba(0, 0, 0, 0.15);
  transition: all 0.3s ease;
}

.social-btn:hover {
  transform: translateY(-3px) scale(1.05);
  box-shadow: 0 8px 25px rgba(0, 0, 0, 0.25);
}

/* Acciones rápidas */
.action-buttons {
  padding: 0 32px 32px;
  display: flex;
  flex-direction: column;
  gap: 12px;
}

.action-btn {
  justify-content: flex-start;
  padding: 16px 20px;
  border-radius: 12px;
  font-weight: 500;
}

/* Formulario */
.form-panel {
  min-height: fit-content;
}

.contact-form {
  padding: 0 32px 32px;
}

.form-row {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 20px;
  margin-bottom: 20px;
}

.form-group {
  margin-bottom: 24px;
}

.modern-input {
  transition: all 0.3s ease;
}

.modern-input :deep(.q-field__control) {
  border-radius: 12px;
}

.modern-input:focus-within {
  transform: translateY(-2px);
}

.terms-text {
  font-size: 0.9rem;
  color: #64748b;
}

.terms-link {
  color: #667eea;
  text-decoration: none;
  font-weight: 500;
}

.terms-link:hover {
  text-decoration: underline;
}

.form-actions {
  display: flex;
  gap: 16px;
  margin-top: 32px;
}

.submit-btn {
  background: var(--primary-gradient) !important;
  color: white;
  border: none;
  border-radius: 12px;
  padding: 16px 32px;
  font-weight: 600;
  box-shadow: 0 4px 16px rgba(102, 126, 234, 0.3);
  transition: all 0.3s ease;
  flex: 1;
  min-height: 48px;
}

.submit-btn:hover {
  transform: translateY(-2px);
  box-shadow: 0 8px 25px rgba(102, 126, 234, 0.4);
}

.clear-btn {
  border-radius: 12px;
  padding: 16px 24px;
  font-weight: 500;
  min-height: 48px;
}

/* Sección del mapa */
.map-section {
  margin-top: 40px;
}

.map-container {
  padding: 0;
  background: #f8fafc;
  border-radius: 0 0 24px 24px;
}

.map-placeholder {
  height: 350px;
  display: flex;
  align-items: center;
  justify-content: center;
  background: linear-gradient(135deg, #f8fafc 0%, #e2e8f0 100%);
}

.map-content {
  text-align: center;
  padding: 40px;
}

.map-content h4 {
  margin: 16px 0 8px;
  color: #2d3748;
  font-size: 1.3rem;
  font-weight: 600;
}

.map-content p {
  margin: 0 0 24px;
  color: #64748b;
}

/* Estilos para debug */
.test-actions {
  border-top: 2px dashed #ccc;
  padding-top: 16px;
  margin-top: 16px;
}

/* Responsive */
@media (max-width: 1024px) {
  .contact-grid {
    grid-template-columns: 1fr;
    gap: 30px;
  }

  .hero-title {
    font-size: 3rem;
  }

  .hero-stats {
    gap: 20px;
  }
}

@media (max-width: 768px) {
  .hero-title {
    font-size: 2.5rem;
  }

  .hero-subtitle {
    font-size: 1.1rem;
  }

  .form-row {
    grid-template-columns: 1fr;
    gap: 16px;
  }

  .card-header {
    padding: 24px 24px 20px;
  }

  .contact-items,
  .social-buttons,
  .action-buttons,
  .contact-form {
    padding: 0 24px 24px;
  }

  .hero-stats {
    flex-direction: column;
    gap: 16px;
  }

  .form-actions {
    flex-direction: column;
  }
}

@media (max-width: 480px) {
  .container {
    padding: 40px 16px;
  }

  .hero-section {
    padding: 60px 0 40px;
  }

  .hero-title {
    font-size: 2rem;
  }
}
</style>
