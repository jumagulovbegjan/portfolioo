<template>
  <main class="main">
    <div class="project_info">
      <div class="project_info-part">
        <div class="project_info-cart" v-for="item in items" :key="item.id">
    <h1>{{ item.title }}</h1>
   <img style="border: 1px solid rgba(233, 233, 233, 1);" class="images" :src="item.img" alt="">
    <p>{{ item.text }}</p>
    <div class="project_info-links">
      <a :href="item.link" target="_blank"><img style="width: 24px; height: 24px;" src="@/assets/img/show.svg" alt=""></a>
    <a :href="item.git" target="_blank"><img style="width: 24px; height: 24px;" src="@/assets/img/github.svg" alt=""></a>
    </div>
        </div>
    </div>
    </div>
  </main>
</template>

<script>
import Object from '@/fileImg/abject.js';
export default {
  data(){
    return {
      items: Object
    }
  }
}
</script>

<style lang="scss">
.project_info{
  width: 100%;
  min-height: 100vh;
  padding: 30px ;
  &-part{
    display: grid;
  grid-template-columns: repeat(4, 1fr);
  
  gap: 30px;
  padding: 20px;
  height: 400px;
    gap: 14px;
    .images{
      width: 100%;
      height: 150px;
      object-fit: cover;
      border-radius: 10px;
    }
  }
  &-cart{
    width: 300px;
    padding: 10px 7px;
    border-radius: 10px;
 background: rgba(50, 50, 72, 0.2);
    border: 1px solid rgba(148, 146, 146, 0.3);
  backdrop-filter: blur(2px);
    color: rgb(242, 242, 242);
    display: flex;
    flex-direction: column;
    justify-content: center;
    align-items: center;
    gap: 10px;
    a{
      text-decoration: none;
      color: rgb(0, 0, 0);
      background: #ffffff;
      padding: 5px 10px;
      border-radius: 5px;
      padding: 5px;
    }
    
  }
  &-links{
    display: flex;
    gap: 10px;
  }
  &-cart:hover{
     transform: scale(1.01);
  transition: 0.5s;
  box-shadow: 0 0 15px rgba(255,255,255,0.4);
  }

}
</style>