<script setup>

defineProps({
    bgColor: String,
    size: String,
    cursor: String
})


</script>


<template>
    <div class="circle" :style="{
        backgroundColor: bgColor,
        height: size || '10px',
        width: size || '10px',
         cursor: 'pointer'

    }">

    <slot></slot>
    </div>

  
</template>


<style scoped>
.circle{
    border-radius: 50%;
    width: 12px;
    height: 12px;
}
.circle {
    border-radius: 50%;
    position: relative;
}


</style>