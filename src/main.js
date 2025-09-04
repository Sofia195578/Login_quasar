import { createApp } from 'vue' 
import { Quasar, Notify } from 'quasar'
import {router} from "./router/router.js"
import {createPinia} from 'pinia'
import piniaPluginPersistedstate from 'pinia-plugin-persistedstate'

import'@quasar/extras/material-icons/material-icons.css'

import 'quasar/src/css/index.sass'


import './style.css'
import App from './App.vue'
const myApp= createApp(App)
const pinia = createPinia()
pinia.use(piniaPluginPersistedstate)

myApp.use(Quasar, {
plugins: {
    Notify
},})

myApp.use(router)
myApp.use(pinia)
myApp.mount('#app')
