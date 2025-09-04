import { defineStore } from "pinia";
import { ref } from "vue";

export const usePruebasStores = defineStore("user", ()=>{
    let token = ref("")

    function setToken(tk){
        console.log(tk);
        token.value = tk
    }

    return{
        token, setToken
    }
},{
    persist: true
})