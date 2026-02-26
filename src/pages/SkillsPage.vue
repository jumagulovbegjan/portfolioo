<template>
<main class="main">
    <div class="skills_info">
        <div class="skills_info-cart" v-for="item in cart" :key="item.id">
          <img  style="width: 150px; height: 150px;" :src="item.img" alt="">
          <h2>{{ item.name }}</h2>
        </div>
    </div>
</main>
</template>

<script>
import Object from '@/fileImg/skills.js';
export default {
data(){
    return{
    cart: Object
    }
}
}
</script>

<style lang="scss">
.skills_info{
    display: grid;
    grid-template-columns: repeat(3, 1fr);
    gap: 20px;
    padding: 30px;
    color: white;

    &-cart{
        display: flex;
        flex-direction: column;
        align-items: center;
        gap: 20px;
        background: rgba(255, 255, 255, 0.1);
        backdrop-filter: blur(2px);
        border-radius: 10px;
        border: 1px solid rgba(255, 255, 255, 0.3);
        padding: 20px;
         transition: 0.5s ease;
        animation: animationCart 1s ease forwards;
    }
    &-cart:hover{
box-shadow:  0 0 10px rgba(255,255,255,0.3),
    0 0 25px rgba(255,255,255,0.2),
    0 0 50px rgba(255,255,255,0.15);;
}
    }
    @keyframes animationCart {
  from {
    opacity: 0;
    transform: translateY(40px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

</style>