<template>
  <main class="pagina-login">
    <section class="card-login">
      <h1>Iniciar sesión</h1>

      <form @submit.prevent="iniciarSesion">
        <div class="campo">
          <label for="usuario">Usuario</label>
          <input
            id="usuario"
            v-model="usuario"
            type="text"
            placeholder="Ej: admin"
            autocomplete="username"
          />
        </div>

        <div class="campo">
          <label for="password">Contraseña</label>
          <input
            id="password"
            v-model="password"
            type="password"
            placeholder="Ej: 123456"
            autocomplete="current-password"
          />
        </div>

        <p v-if="authStore.error" class="error">
          {{ authStore.error }}
        </p>

        <button type="submit" :disabled="authStore.cargando">
          {{ authStore.cargando ? "Ingresando..." : "Ingresar" }}
        </button>
      </form>

      <p class="ayuda">
        Usuario de prueba: <strong>admin</strong> |
        Contraseña: <strong>123456</strong>
      </p>
    </section>
  </main>
</template>

<script setup>
import { ref } from "vue";
import { useRouter } from "vue-router";
import { useAuthStore } from "../stores/authStore";

const router = useRouter();
const authStore = useAuthStore();

const usuario = ref("");
const password = ref("");

const iniciarSesion = async () => {
  await authStore.login(usuario.value, password.value);

  if (authStore.isAuthenticated) {
    router.push("/dashboard");
  }
};
</script>