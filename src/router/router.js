import {createRouter, createWebHistory} from "vue-router"
import login from "../views/login.vue"
import principal from "../layouts/principal.vue"
import productos from "../views/productos.vue"

const routes=[
    {path:"/", component:login},
    {path:"/principal", component:principal,
        children:[
        {path:"/productos", component: productos}
    ]}
]

export const router = createRouter({
    history:createWebHistory(),
    routes 
})