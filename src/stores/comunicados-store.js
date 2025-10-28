import { defineStore } from 'pinia'
import { ref, computed } from 'vue'

export const useComunicadosStore = defineStore('comunicados', () => {
  // Estado
  const comunicados = ref([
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
      estado: 'publicado'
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
  ])
  
  const loading = ref(false)

  // Getters
  const comunicadosPublicados = computed(() => 
    comunicados.value.filter(c => c.estado === 'publicado')
  )
  
  // Acciones
  function agregarComunicado(comunicado) {
    const newId = Math.max(...comunicados.value.map(c => c.id), 0) + 1
    const newNumero = Math.max(...comunicados.value.map(c => c.numero), 0) + 1
    
    // Añadir al principio del array para que se muestre primero
    comunicados.value.unshift({
      ...comunicado,
      id: newId,
      numero: newNumero
    })
    
    return newId
  }
  
  function actualizarComunicado(comunicado) {
    const index = comunicados.value.findIndex(c => c.id === comunicado.id)
    if (index !== -1) {
      comunicados.value[index] = { ...comunicado }
    }
  }
  
  function eliminarComunicado(id) {
    comunicados.value = comunicados.value.filter(c => c.id !== id)
  }
  
  function incrementarVistas(id) {
    const comunicado = comunicados.value.find(c => c.id === id)
    if (comunicado) {
      comunicado.vistas++
    }
  }

  async function cargarComunicados() {
    loading.value = true
    try {
      // Simulación de carga de datos
      await new Promise(resolve => setTimeout(resolve, 1000))
      // Los datos ya están cargados en el estado inicial
      return comunicados.value
    } finally {
      loading.value = false
    }
  }

  return {
    comunicados,
    comunicadosPublicados,
    loading,
    cargarComunicados,
    agregarComunicado,
    actualizarComunicado,
    eliminarComunicado,
    incrementarVistas
  }
})