<template>
 <main class="main">
  <div class="info_title">
  
 <div class="cart_info">
   <h1 class="title">Hi, I'm Begjan</h1>
   <h1 class="title">Front-End Developer</h1>
   <p class="text">I build modern web interfaces
</p>
<div class="btn">
  <a href="https://github.com/jumagulovbegjan" target="_blank" rel="noopener noreferrer">

  <img class="imagess" src="@/assets/img/github1.svg" alt="github">
</a>
    <a href="https://www.instagram.com/jjeninfy?igsh=aTgzZmdybmRrdTVu" target="_blank" rel="noopener noreferrer"><img class="imagess" src="@/assets/img/instagram.svg" alt="">
    </a>

 <a href="tel:998 93 263 08 15">
  <img src="@/assets/img/phone.svg" class="imagess"/>
</a>

    <button class="button">
  <router-link style="text-decoration: none; color: white;" to="/contact">
Contact
  </router-link>

  </button>
 
</div>
 </div>
 </div>
 </main>
</template>

<script>
export default {

}
</script>

<style>
.main{
  width: 100%;
  min-height: 75vh;
  margin: 0 auto;
}
.info_title{
  display: flex;
  justify-content: center;
  align-items: center;
  width: 100%;
  height: 500px;
  color: white;
 
}
.title{
  display: flex;
  justify-content: center;
  align-content: center;
}
.cart_info{
  width: 900px;
  font-size: 37px;
    background: rgba(50, 50, 72, 0.2);
    border: 1px solid rgba(148, 146, 146, 0.3);

    backdrop-filter: blur(4px);
    border-radius: 10px;
    padding: 30px;

}

.text{
  display: flex;
  justify-content: center;
}
.btn{
  display: flex;
  justify-content: center;
  align-items: center;
  padding: 15px;
  gap: 30px;
  
}
.button{
  width: 130px;
  height: 40px;
  border-radius: 40px;
  color: white;
  background: black;
  background: rgba(250, 250, 250, 0.3);
  backdrop-filter: blur(4px) ;
  border: 0.5px solid #DFB6B2;
  transition: 0.5s ease;
  font-size: 15px;

  
}
.button:hover{
box-shadow:  0 0 10px rgba(255,255,255,0.3),
    0 0 25px rgba(255,255,255,0.2),
    0 0 50px rgba(255,255,255,0.15);;
}
.imagess{
  width: 50px;
  height: 50px;
  color: white;
  transition: 0.5s ease;
}
.imagess:hover{
  filter: drop-shadow(0 0 5px rgba(255,255,255,0.3));
}
@media (max-width: 1000px) {
  .info_title{
    width: 100%;
    padding: 20px;
  }
  .cart_info{
    width: 850px;
    font-size: 25px;
  }

}
@media (max-width: 590px){
  .cart_info{
 display: flex;
 flex-direction: column;
 font-size: 23px;
 padding: 10px
  }
  .btn{
    gap: 20px;
    padding: 20px;
  }
  .info_title{
display: flex;
justify-content: center;
align-items: flex-start;
margin: 30px 0;
height: 300px;
  }
}
@media (max-width: 360px){
.title{
  font-size: 28px;
}
.cart_info{
  width: 300px;
}
.text{
  font-size: 18px;
}
.imagess{
  width: 35px;
}
.info_title{
  height: 25vh;
}
}
</style>