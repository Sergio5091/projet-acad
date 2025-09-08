<script setup>

import Applayout from './layout/Applayout.vue';


</script>

<template>

  <div class="wrapper-app">
    <Applayout/>
  </div>
</template>

<style scoped>
.wrapper-app{
  width: 450px;
  height: 820px;
  border-radius: 35px;
  padding: 10px;
  background-color: var(--secondary-color);
  box-shadow: rgba(251, 251, 251, 0.4) 0px 2px 4px,
   rgba(255, 255, 255, 0.3) 0px 7px 13px -3px,
    rgba(0, 0, 0, 0.2) 0px -3px 0px inset;
}


</style>
