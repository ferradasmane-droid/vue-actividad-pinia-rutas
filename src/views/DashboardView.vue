<template>
  <main class="pagina-dashboard">
    <section class="encabezado">
      <div>
        <h1>Dashboard</h1>
        <p>Bienvenida, {{ authStore.usuario }}</p>
      </div>

      <button class="btn-salir" @click="cerrarSesion">Cerrar sesión</button>
    </section>

    <section class="contenido">
      <h2>Lista de frameworks</h2>

      <p v-if="frameworksStore.cargando">Cargando frameworks...</p>

      <p v-if="frameworksStore.error" class="error">
        {{ frameworksStore.error }}
      </p>

      <div v-if="!frameworksStore.cargando" class="lista-frameworks">
        <article
          v-for="framework in frameworksStore.frameworks"
          :key="framework.id"
          class="card-framework"
        >
          <div class="titulo-framework">
            <span class="icono-framework"> {{ framework.icono }} </span>
            <h3>{{ framework.nombre }}</h3>
          </div>
          <p>{{ framework.descripcion }}</p>
        </article>
      </div>
    </section>
  </main>
</template>

<script setup>
import { onMounted } from 'vue'
import { useRouter } from 'vue-router'

import { useAuthStore } from '../stores/authStore'
import { useFrameworksStore } from '../stores/frameworksStore'

const router = useRouter()

const authStore = useAuthStore()
const frameworksStore = useFrameworksStore()

onMounted(() => {
  frameworksStore.obtenerFrameworks()
})

const cerrarSesion = () => {
  authStore.logout()
  router.push('/login')
}
</script>
