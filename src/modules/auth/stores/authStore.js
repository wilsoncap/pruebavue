// generar toda la logica necesaria para el proceso de autenticacion

import { defineStore } from "pinia";
import authService from "../services/authService";
import { computed, ref } from "vue";


export const useAuthStore = defineStore('auth', ()=>{

    const token = ref(localStorage.getItem('access_token') || null)
    // const isAuthenticated = computed(()=> token.value ? true : false)
    const isAuthenticated = computed(()=> !!token.value)

    async function login(credentials){
        try {
            const response = await authService.login(credentials);

            localStorage.setItem('access_token', response.access_token)
        } catch (error) {
            throw error;
        }
    }



    return {
        isAuthenticated,
        login
    }

})