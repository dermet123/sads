<template>
  <div class="contenedor-principal">
    <h2 class="titulo-principal">Búsqueda de Documentos</h2>

    <q-card class="tarjeta-busqueda">
      <q-card-section>
        <q-form @submit="realizarBusqueda" class="formulario-busqueda">
          <!-- Criterios principales -->
          <div class="campo-grupo">
            <q-input v-model="criterios.emisor" label="Otorgante" outlined dense clearable>
              <template v-slot:prepend>
                <q-icon name="edit_document" />
              </template>
            </q-input>
          </div>

          <div class="campo-grupo">
            <q-input v-model="criterios.receptor" label="Favorecido" outlined dense clearable>
              <template v-slot:prepend>
                <q-icon name="person" />
              </template>
            </q-input>
          </div>

          <div class="campo-grupo">
            <q-input v-model="criterios.director" label="Notario" outlined dense clearable>
              <template v-slot:prepend>
                <q-icon name="gavel" />
              </template>
            </q-input>
          </div>

          <!-- Filtros -->
          <div class="fila-campos">
            <q-input
              v-model="criterios.fechaDesde"
              label="Fecha Desde"
              type="date"
              outlined
              dense
            />

            <q-input
              v-model="criterios.fechaHasta"
              label="Fecha Hasta"
              type="date"
              outlined
              dense
            />
          </div>

          <div class="fila-campos">
            <q-select
              v-model="criterios.tipoDocumento"
              :options="tiposDocumento"
              label="Tipo Documento"
              outlined
              dense
              clearable
            />

            <q-select
              v-model="criterios.estado"
              :options="estadosDocumento"
              label="Estado"
              outlined
              dense
              clearable
            />
          </div>

          <!-- Botones -->
          <div class="botones-accion">
            <q-btn
              flat
              label="Limpiar"
              icon="clear"
              @click="limpiarFormulario"
              :disable="cargando"
            />

            <q-btn
              type="submit"
              label="Buscar"
              color="primary"
              icon="search"
              :loading="cargando"
              :disable="!tieneCriterios"
            />
          </div>
        </q-form>
      </q-card-section>
    </q-card>

    <!-- Modal de Resultados -->
    <q-dialog v-model="mostrarModal">
      <q-card style="min-width: 400px">
        <q-card-section>
          <div class="text-h6">Resultados</div>
          <div class="text-subtitle2">{{ resultados.length }} documento(s) encontrado(s)</div>
        </q-card-section>

        <q-card-section class="q-pt-none">
          <div v-if="resultados.length > 0">
            <div v-for="resultado in resultados" :key="resultado.id" class="item-resultado">
              <div class="text-weight-bold text-primary">{{ resultado.codigo }}</div>
              <div>{{ resultado.asunto }}</div>
              <div class="text-caption text-grey-6">{{ resultado.fecha }}</div>
            </div>
          </div>
          <div v-else class="text-center text-grey-6">No se encontraron resultados</div>
        </q-card-section>

        <q-card-actions align="right">
          <q-btn flat label="Cerrar" color="primary" @click="mostrarModal = false" />
        </q-card-actions>
      </q-card>
    </q-dialog>
  </div>
</template>

<script setup>
import { ref, reactive, computed } from 'vue'
import { useQuasar } from 'quasar'

const $q = useQuasar()

// Estado reactivo
const cargando = ref(false)
const mostrarModal = ref(false)
const resultados = ref([])

// Datos del formulario
const criterios = reactive({
  emisor: '',
  receptor: '',
  director: '',
  fechaDesde: '',
  fechaHasta: '',
  tipoDocumento: '',
  estado: '',
})

// Opciones
const tiposDocumento = ['Oficio', 'Memorando', 'Circular', 'Resolución', 'Carta', 'Informe']
const estadosDocumento = ['Pendiente', 'En Proceso', 'Finalizado', 'Archivado']

// Computed
const tieneCriterios = computed(() => {
  return Object.values(criterios).some((valor) =>
    typeof valor === 'string' ? valor.trim() !== '' : valor !== null,
  )
})

// Métodos
const limpiarFormulario = () => {
  Object.keys(criterios).forEach((key) => {
    criterios[key] = ''
  })
}

const realizarBusqueda = async () => {
  if (!tieneCriterios.value) return

  cargando.value = true

  try {
    // Simular llamada API
    await new Promise((resolve) => setTimeout(resolve, 1500))

    // Resultados simulados
    resultados.value = [
      {
        id: 1,
        codigo: 'DOC-2024-001',
        asunto: 'Solicitud de Certificado de Estudios',
        emisor: criterios.emisor || 'Dr. Carlos Mendoza',
        fecha: '15/12/2024',
      },
      {
        id: 2,
        codigo: 'DOC-2024-002',
        asunto: 'Informe de Gestión Académica',
        emisor: criterios.emisor || 'Lic. María González',
        fecha: '18/12/2024',
      },
    ]

    // Notificación
    $q.notify({
      message: `Se encontraron ${resultados.value.length} documento(s)`,
      color: 'positive',
      icon: 'check_circle',
      position: 'top',
    })

    // Mostrar modal
    mostrarModal.value = true
  } catch {
    $q.notify({
      message: 'Error al realizar la búsqueda',
      color: 'negative',
      icon: 'error',
    })
  } finally {
    cargando.value = false
  }
}
</script>

<style scoped>
body {
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  min-height: 100vh;
}

.contenedor-principal {
  max-width: 600px;
  margin: 0 auto;
  padding: 2rem 1rem;
  min-height: 100vh;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  position: relative;
}

.contenedor-principal::before {
  content: '';
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background:
    radial-gradient(circle at 20% 80%, rgba(120, 119, 198, 0.3) 0%, transparent 50%),
    radial-gradient(circle at 80% 20%, rgba(255, 255, 255, 0.15) 0%, transparent 50%),
    radial-gradient(circle at 40% 40%, rgba(120, 119, 198, 0.2) 0%, transparent 50%);
  pointer-events: none;
}

.titulo-principal {
  text-align: center;
  color: white;
  font-size: 2.2rem;
  margin-bottom: 2rem;
  font-weight: 600;
  text-shadow: 0 2px 10px rgba(0, 0, 0, 0.3);
  position: relative;
  z-index: 1;
}

.tarjeta-busqueda {
  border-radius: 20px;
  backdrop-filter: blur(20px);
  background: rgba(255, 255, 255, 0.95);
  box-shadow: 0 20px 40px rgba(0, 0, 0, 0.1);
  border: 1px solid rgba(255, 255, 255, 0.2);
  position: relative;
  z-index: 1;
}

.formulario-busqueda {
  display: flex;
  flex-direction: column;
  gap: 1.5rem;
  padding: 1rem;
}

.campo-grupo {
  width: 100%;
}

.fila-campos {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 1rem;
}

.botones-accion {
  display: flex;
  gap: 1rem;
  justify-content: center;
  margin-top: 1.5rem;
}

.botones-accion .q-btn {
  min-width: 120px;
  border-radius: 25px;
  font-weight: 500;
  transition: all 0.3s ease;
}

.botones-accion .q-btn:hover {
  transform: translateY(-2px);
  box-shadow: 0 8px 25px rgba(25, 118, 210, 0.3);
}

.item-resultado {
  padding: 1rem;
  border: 1px solid #e0e0e0;
  border-radius: 12px;
  margin-bottom: 0.5rem;
  background: linear-gradient(135deg, #f8f9ff 0%, #ffffff 100%);
  transition: transform 0.2s ease;
}

.item-resultado:hover {
  transform: translateY(-2px);
  box-shadow: 0 4px 15px rgba(0, 0, 0, 0.1);
}

@media (max-width: 600px) {
  .contenedor-principal {
    padding: 1rem;
  }

  .fila-campos {
    grid-template-columns: 1fr;
  }

  .botones-accion {
    flex-direction: column;
  }

  .titulo-principal {
    font-size: 1.8rem;
  }
}
</style>
