import { defineStore } from "pinia";
import apiClient from "../api/apiClient";

export const useFrameworksStore = defineStore("frameworks", {
  state: () => ({
    frameworks: [],
    cargando: false,
    error: "",
  }),

  actions: {
    async obtenerFrameworks() {
      this.cargando = true;
      this.error = "";

      try {
        const respuesta = await apiClient.get("/frameworks");
        this.frameworks = respuesta.data;
      } catch (error) {
        this.error = "No se pudieron cargar los frameworks.";
      } finally {
        this.cargando = false;
      }
    },
  },
});