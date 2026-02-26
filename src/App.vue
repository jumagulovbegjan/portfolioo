<template>
    <div id="stars"></div>
  <div id="stars2"></div>
  <div id="stars3"></div>
  <NavInfo/>
  <router-view/>
</template>

<script>
  import NavInfo from './components/NavInfo.vue';
export default {
   name: 'App',
components: {
  NavInfo,
}

}
</script>

<style lang="scss">
@import './assets/stars.scss';
@import './assets/fonts.scss';
*{
  margin: 0;
  padding: 0;
  box-sizing: border-box;
  
}
html, body, #app {
  width: 100%;
  height: 100%;
}


body {
  overflow-y: auto;
}


</style>