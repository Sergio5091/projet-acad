<script setup>
import CircleComponent from './CircleComponent.vue';
 
const emit = defineEmits(["showModal"]);
 
const showModal = () => {
    emit("showModal");
}
 
 
</script>
 
 
<template>
    <CircleComponent bgColor="blue" size="70px" cursor="pointer" @click="showModal">
        <div class="add slot">+</div>
    </CircleComponent>
</template>
 
 
<style scoped>
.add {
    color: white;
    font-size: 6rem;
    font-weight: bold;
}
 
.slot {
    position: absolute;
    top: -22px;
    left: 8px;
}
</style>