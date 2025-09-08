<script setup>
import { onUnmounted } from 'vue';
import Task from './Task.vue';
const props = defineProps({
    newTask: Array
})
    
</script>

<template>

    <div class="container-tasks">

        <Task :newTask="newTask"/>
  

    </div>

</template>


<style scoped>

.container-tasks{
    height: 500px;
    padding: 8px 5px;
    overflow-y: scroll;
    scrollbar-width: thin;
    display: grid;
    grid-template-columns: repeat(2,1fr);
    gap: 7px;
    box-shadow: 0 20px 50px rgba(0,0,0,0.2)
    
}

</style>