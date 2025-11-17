import { useAuthStore } from "@/modules/auth/stores/authStore";


export const authGuard = (to, from, next) =>{

    const authStore = useAuthStore()
    //si la ruta tiene una metadata requiresAuth y el usuario no esta autenticado
    if (to.meta.requiresAuth && !authStore.isAuthenticated) {
        next({name: 'loguin'})
    }else if(to.meta.requiresGuest && authStore.isAuthenticated){
        next({name: 'home'})
    }else {
        next() 
    }

}