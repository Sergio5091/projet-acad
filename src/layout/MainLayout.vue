<script setup>
import { computed, onMounted, onUnmounted, reactive, ref, watch } from 'vue'
import TaskList from '@/components/TaskList.vue';
import AddTask from '@/components/AddTask.vue'
defineProps({
    displayModal: Boolean,
    tasks: Array
});
const newTask = ref([])
const addTask = (val) => {
    newTask.value.push(val)
    task = newTask.value;
}
const emit = defineEmits(["close-form","tabTask"]);


const statTask = computed(() => {
    return {
        afaire: newTask.value.filter(task => task.importance === "aFaire"),
        imp: newTask.value.filter(task => task.importance === "important"),
        urg: newTask.value.filter(task => task.importance === "urgent"),
        enCours: newTask.value.filter(task => task.statut === "enCours"),
        termine: newTask.value.filter(task => task.statut === "terminee")
    }
})


// Émettre quand les stats changent
watch(statTask, (newStats) => {
    emit("staTask", {
        afaire: newStats.afaire.length,
        imp: newStats.imp.length,
        urg: newStats.urg.length,
        enCours: newStats.enCours.length,
        termine: newStats.termine.length
    })
}, { deep: true })


emit("tabTask",newTask.value)




</script>


<template>
   

    <div class="main-container">
        <TaskList :newTask="newTask" />
        <AddTask v-if="displayModal" @close-form="emit('close-form')" @ajouterTache="addTask" />
    </div>

</template>


<style scoped>
.main-container {
    position: relative;
}
</style>