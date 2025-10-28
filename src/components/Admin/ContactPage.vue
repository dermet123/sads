<template>
  <!-- Directiva de Quasar, padding para todos, una fila, centrar los elementos, q, espacio entre columnas tamaño de espacio -->

  <marquee direction="left" scrollamount="10px" behavior="aside">
    <p style="letter-spacing: 10px; text-shadow: 2px 2px 5px gray"><b>CONTACTO</b></p>
  </marquee>
  <div>
    <div class="q-pa-md">
      <div class="row q-col-gutter-md">
        <div class="col-xs-12 col-sm-6 col-md-6">
          <q-card class="my-card">
            <q-card-section>
              <!-- {{ lorem }} -->
              <div class="q-md row items-start">
                <!-- Menu Primer Column -->
                <p>
                  <q-icon :name="icon1" color="yellow-10" size="20px" /><b> Email: </b>
                  contacto@archivoregionalpuno.gob.pe
                </p>

                <!-- Color de la línea -->

                <q-linear-progress :value="progress" class="q-mb-md" />

                <p>
                  <q-icon :name="icon2" color="yellow-10" size="20px" /><b> Telefono: </b>
                  (+051) 368501
                </p>
                <q-linear-progress :value="progress" class="q-mb-md" />
                {{ men }}
                <div class="column items-start">
                  <p class="text-subtitle2 text-amber-10 q-mb-sm">
                    Oficinas de Información Permanente:
                  </p>
                  <p>
                    <q-icon
                      name="accessibility_new"
                      color="yellow-10"
                      size="20px"
                      class="q-mr-sm"
                    /><b>Puno</b>
                  </p>

                  <p class="q-ml-lg">Jr. Deustua Nº 356, en la Plaza de Armas, Puno</p>
                  <p class="q-ml-lg">
                    <b>Horario de Atención: </b> Lunes a Viernes, 8am - 1pm / 2pm - 4pm
                  </p>
                  <p class="q-ml-lg">
                    <b>Gobierno Regional de Puno: </b> Lunes a Viernes, 8am - 1pm / 2pm - 4pm
                  </p>
                </div>
              </div>
            </q-card-section>
          </q-card>
        </div>
        <div class="col-xs-12 col-sm-6 col-md-6">
          <q-card
            class="my-card text-white"
            style="background: radial-gradient(circle, #fff 0%, #edf0f0 100%)"
          >
            <q-card-section>
              <q-form class="q-gutter-md"
                ><q-input
                  filled
                  v-model="nombre"
                  label="Tu nombre * "
                  hint="Nombre y Apellido"
                  lasy-rules
                  :rules="[(a) => (a && a.length > 0) || 'Por favor escribe algo']"
                />

                <q-input
                  filled
                  v-model="correo"
                  label="Numero Celular *"
                  hide="Telefono de Celular"
                  type="number"
                  lazy-rules
                  :rules="[(a) => (a && a.length > 0) || 'Por favor escribe algo']"
                />
                <q-input label="Tu mensaje *" v-model="text" filled type="textarea" />
                <q-toggle
                  v-model="accept"
                  label="Aceptas los terminos y referencias"
                  color="red"
                  keep-color
                  class="text-red"
                />
                <div>
                  <q-btn label="Enviar" type="submit" color="primary" />
                </div>
              </q-form>
            </q-card-section>
          </q-card>
        </div>
      </div>
    </div>
    <!-- Segunda fila - 1 card que ocupa 2 columnas -->
    <div class="row">
      <div class="col-12">
        <q-card class="full-width-card">
          <q-card-section>
            <div class="row items-center">
              <div class="col">
                <div class="text-h5">📍 Nuestra Ubicación</div>
                <div class="text-subtitle1 text-grey-7">Visítanos en nuestras instalaciones</div>
              </div>
              <div class="col-auto">
                <q-btn
                  color="primary"
                  icon="directions"
                  label="Cómo llegar"
                  @click="openGoogleMaps"
                />
              </div>
            </div>
          </q-card-section>

          <q-separator />

          <q-card-section class="q-pa-none">
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d124448.43100107002!2d-70.050824!3d-12.579738!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x916dd62bca9e0b2d%3A0x7f3c77f54f312630!2sPuno!5e0!3m2!1ses!2spe!4v1700000000000!5m2!1ses!2spe"
              width="100%"
              height="450"
              style="border: 0"
              allowfullscreen
              loading="lazy"
            >
            </iframe>
          </q-card-section>

          <q-card-section>
            <div class="row">
              <div class="col-12 col-md-6">
                <div class="text-h6">📌 Dirección</div>
                <p>Av. Principal #123<br />Puno, Perú</p>

                <div class="text-h6 q-mt-md">🕒 Horario de Atención</div>
                <p>Lunes a Viernes: 8:00 AM - 6:00 PM<br />Sábados: 9:00 AM - 1:00 PM</p>
              </div>

              <div class="col-12 col-md-6">
                <div class="text-h6">📞 Contacto</div>
                <p><q-icon name="phone" /> (051) 123-4567</p>
                <p><q-icon name="email" /> info@tuempresa.com</p>

                <div class="q-mt-md">
                  <q-btn outline color="primary" icon="share" label="Compartir ubicación" />
                </div>
              </div>
            </div>
          </q-card-section>
        </q-card>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue'
const accept = ref(false)

//
//Constantes
// const lorem =
//   'Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum.'
const men =
  'Entidad encargada de preservar el patrimonio documental de una nación, gestionando y organizando documentos de las instituciones estatales para su acceso, investigación y consulta pública'

let icon1 = 'email'
let icon2 = 'phone'

//linea
const progress = 50
</script>

<style lang="sass" scoped>
.my-card
  width: 100%
  max-width: 300px
//    min-height: 150px;
</style>

<!-- <div class="row">
  <div class="col-12">
    <q-card class="full-width-card">
      <q-card-section class="q-pa-none">
        <div class="text-h6 q-pa-md">Ubicación</div>
        <div class="text-subtitle2 q-px-md q-pb-md">Nuestra ubicación en Google Maps</div>


        <iframe
          src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d124448.43100107002!2d-70.050824!3d-12.579738!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x916dd62bca9e0b2d%3A0x7f3c77f54f312630!2sPuno!5e0!3m2!1ses!2spe!4v1700000000000!5m2!1ses!2spe"
          width="100%"
          height="400"
          style="border:0;"
          allowfullscreen=""
          loading="lazy"
          referrerpolicy="no-referrer-when-downgrade">
        </iframe>
      </q-card-section>
    </q-card>
  </div>
</div> -->
