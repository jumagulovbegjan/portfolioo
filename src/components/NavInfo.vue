<template>
 <nav class="nav_info">
    <div class="nav_info-part">
      <div class="nav_info-logo">
          <router-link class="link" to="/">
        <h1>&lt;/&gt;</h1>
    </router-link>
      </div>
      <div 
  class="nav_info-burger" 
  :class="{active:burger}"
  @click="burger = !burger"
>
  <span></span>
</div>
    <ul class="nav_info-links" @click="burger = false">
        <li v-for="link in links" :key="link.id">
           <router-link :to="link.url">{{ link.title }}</router-link>
        </li>
    </ul>
    
    </div>
 </nav>
</template>

<script>


export default {
  data(){
    return {
        links: [
         {title:'Home', url: '/', id:1},
           {title:'About', url: '/about', id:2},
             {title:'Project', url: '/project', id:3},
               {title:'Skills', url: '/skills', id:4},
                 {title:'Contact', url: '/contact', id:5}
        ],
        burger: false
    }
  }

}
</script>

<style lang="scss">
 .nav_info {
    width: 100%;
  height: 100px;
  position: relative;
  z-index: 100;
  background: rgba(255, 255, 255, 0.1);
  backdrop-filter: blur(2px);
    border: 1px solid rgba(255, 255, 255, 0.3);
  color: white;
  padding: 10px;
  &-part {
    display: flex;
    justify-content: space-around;
    align-items: center;
    padding: 20px;
  }
  &-burger {
    display: none;
    flex-direction: column;
    gap: 5px;
    cursor: pointer;
     &.active span{
                transform: scale(0);
            }
            &.active::before{
                transform: rotate(45deg);
                top: 9px;
            }
            &.active::after{
                transform: rotate(-45deg);
                bottom: 9px;
            }
             &::before,
            &::after{
                content: '';
                background-color: white;
                position: absolute;
                width: 100%;
                height: 2px;
                left: 0;
                transition: .2s;
            }
    span {
      width: 25px;
      height: 3px;
      top: 30px;
      gap: 5px;
      background-color: white;
      transition: all 0.3s ease;
    }
  }
  &-links {
    display: flex;
    gap: 40px;
    list-style: none; 
  }
  &-links.active {
    display: flex;
    flex-direction: column;
    top: 100%;
    position: absolute;
    right: 0;
    background: rgba(255, 255, 255, 0.1);
    backdrop-filter: blur(2px);
      border: 1px solid rgba(255, 255, 255, 0.3);
    padding: 10px;
  }


  a {
    text-decoration: none;
    color: white;
  }
  li{
    font-size: 20px;
  }
  .link{
    font-size: 20px;
  }

  @media (max-width: 768px) {
    &-links{
      display: flex;
      flex-direction: column;
     top: 100%;
     position: absolute;
      
      right: 0;
      
    }
    &-burger {
      display: flex;
  position: absolute;
      right: 20px;
      
    }

  
  }
  @media (max-width: 500px) {
    &-part{
      width: 100%;
    }
    
  }
}

</style>