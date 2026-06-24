import { defineStore } from "pinia";

export const useAuthStore = defineStore("auth", {
  state: () => ({
    autenticado: false,
    usuario: "",
    cargando: false,
    error: "",
  }),

  getters: {
    isAuthenticated: (state) => state.autenticado,
  },

  actions: {
    async login(usuario, password) {
      this.cargando = true;
      this.error = "";

      try {
        await new Promise((resolve) => setTimeout(resolve, 700));

        if (!usuario || !password) {
          throw new Error("Debes ingresar usuario y contraseña.");
        }

        if (usuario === "admin" && password === "123456") {
          this.autenticado = true;
          this.usuario = usuario;
        } else {
          throw new Error("Usuario o contraseña incorrectos.");
        }
      } catch (error) {
        this.autenticado = false;
        this.usuario = "";
        this.error = error.message;
      } finally {
        this.cargando = false;
      }
    },

    logout() {
      this.autenticado = false;
      this.usuario = "";
      this.error = "";
    },
  },
});