<script setup>
import taskImage from "@/assets/task.jpg"
import SearchTask from "@/components/SearchTask.vue";
const props = defineProps({
    newTask: Array
});
const emit = defineEmits(["searchTab"]) // ← Déclare l'emit


function searchTab(e) {
  return  emit("searchTab",e)
}

</script>


<template>


    <div class="container-header border-bottom">
        <div class="todo-header">
            <h1>Todo List</h1>
            <div class="img-header">
                <img :src="taskImage" alt="Task Image">
            </div>
        </div>
        <SearchTask :newTask="props.newTask" @searchTab="searchTab"/>
    </div>

</template>


<style scoped>
.container-header {
    display: flex;
    flex-direction: column;
    padding-inline: 10px;
    padding-bottom: 8px;
    margin-bottom: 10px;
}

.border-bottom {
    border-bottom: 3px solid var(--quaternary-color)
}

.todo-header {
    display: flex;
    justify-content: space-between;
    align-items: center;
}

.img-header {
    max-width: 220px;
}
</style>