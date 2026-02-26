import { createRouter, createWebHistory} from "vue-router"
import Home from "@/pages/HomePage.vue"

export const routers = createRouter({
    history: createWebHistory(),
    routes: [
        {path: '/', name: "Home", component: Home},
        {path: '/about', name: "About", component: ()=> import('@/pages/AbountPage.vue') },
        {path: '/project', name: "Project", component: ()=> import('@/pages/ProjectPage.vue') },
        {path: '/skills', name: "Skills", component: ()=> import('@/pages/SkillsPage.vue') },
         {path: '/contact', name: "Contact", component: ()=> import('@/pages/EmailPage.vue') },
 

        


    ]
})
export default routers