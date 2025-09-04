<template>
  <q-layout view="hHh lpR fFf">
    <q-page-container>
      <q-page class="flex flex-center">
        <q-card class="q-pa-lg shadow-10" style="width: 400px; max-width: 90%;">
          <q-card-section class="text-center">
            <q-avatar size="80px" class="bg-primary text-white q-mb-md">
              <q-icon name="person" size="50px" />
            </q-avatar>
            <div class="text-h5 text-primary text-weight-bold">Iniciar Sesión</div>
          </q-card-section>

          <q-separator />

          <q-card-section>
            <q-form  @reset="onReset" class="q-gutter-md">
              <!-- Usuario -->
              <q-input filled v-model="email" label="Usuario *" hint="Ingresa tu usuario" lazy-rules
                :rules="[val => val && val.length > 0 || 'Por favor ingresa un usuario']" />

              <!-- Contraseña -->
              <q-input filled type="password" v-model="password" label="Contraseña *" lazy-rules
                :rules="[val => val && val.length >= 4 || 'Debe tener al menos 4 caracteres']" />

              <!-- Botones -->
              <div class="row justify-center q-gutter-sm q-mt-md">
                <q-btn label="Ingresar" @click="ingresar()" color="primary" /> 
                <q-btn label="Reset" type="reset" color="secondary" />
              </div>
            </q-form>
          </q-card-section>
        </q-card>
      </q-page>
    </q-page-container>
  </q-layout>
</template>

<script setup>
import { ref } from 'vue'
import { useRouter } from "vue-router";
import { useQuasar } from 'quasar'
import { usePruebasStores } from "../store/store.js";
import { postData } from "../services/apiClient.js";

const $q = useQuasar()
const email = ref(null)
const  password = ref(null)
const err = ref(null)
const router = useRouter()
const usePruebas = usePruebasStores()


async function ingresar() {
  try {
    let res = await postData(
      "/auth/login",
      {
        email: email.value,
        password: password.value,
      }
    );

    // {
    //   "correo": "request@gmail.com",
    //     "password": "12345678"
    // }


    console.log("Respuesta completa:", res); 

    usePruebas.token = res.holder.token
    console.log("Token recibido:", usePruebas.token);

    // ✅ Notificación de éxito
    $q.notify({
      color: 'green-5',
      textColor: 'white',
      icon: 'check_circle',
      message: 'Inicio de sesión exitoso 🎉'
    })

    // ✅ Redirigir al layout principal
    router.push('/principal')

  } catch (error) {
    console.log(error?.response?.data);

    // Manejo de mensaje de error)
    const msg = error?.response?.data?.msg
      || error?.response?.data?.errors?.[0]?.msg
      || "Error desconocido";

    err.value = msg;

    // ❌ Notificación de error
    $q.notify({
      color: 'red-5',
      textColor: 'white',
      icon: 'error',
      message: msg
    })
  }
}


function onReset() {
  email.value = null
  password.value = null
}
</script>
