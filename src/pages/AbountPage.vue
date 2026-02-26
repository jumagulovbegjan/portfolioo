<template>
  <main class="main">
    <div class="abount_info">
      <div class="abount_info-part">
      
         <div class="abount_info-title">
          <h1>About Me</h1>
         </div>
         <div class="abount_info-textt">
           <p>
            My goal is to establish a solid place for myself in this field and
            to continue learning it in depth. I am passionate about creating
            beautiful and user-friendly website designs; I am capable of coming
            up with new ideas and turning them into designs. Additionally,
            improving user experiencbe, making websites interactive, and applying
            modern technologies are some of my strengths. I am always eager to
            learn new things and grow professionally.
          </p>
         </div>
        <div class="abount_info-experience">
         <div class="experiencee">
          <h2>1+</h2>
          <p>Years Learning</p>
         </div>
         <div class="experiencee">
          <h2>4+</h2>
          <p>Projects</p>
         </div>
          <div class="experiencee">
            <h2>7+</h2>
            <p>Technologies</p>
         
        </div>
     
      </div>
    </div>
    </div>
  </main>
</template>

<script>
export default {

};
</script>

<style lang="scss">

.abount_info{
  width: 100%;
  min-height: 90vh;
  display: flex;
  justify-content: center;
  align-items: center;
  padding: 20px 0 50px;
  color: white;

&-part{
  width: 80%;
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  gap: 30px;
  font-size: 28px;
  background: rgba(50, 50, 72, 0.2);
    border: 1px solid rgba(148, 146, 146, 0.3);
  backdrop-filter: blur(2px);
  border-radius: 10px;
    padding: 20px;
   animation: cardShow 1s ease forwards;
    
}
@keyframes cardShow {
  from {
    opacity: 0;
    transform: translateY(40px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

&-experience{
  display: flex;
  gap: 50px;
  padding: 20px 0;
}
}
</style>
