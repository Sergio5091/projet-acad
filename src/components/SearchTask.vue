<script setup>
import searchFile from '@/assets/searchFile.png'
import refresh from '@/assets/refresh.png'
import { computed, ref, watch } from 'vue';

const props = defineProps({
    newTask: {
        type: Array,
        default: () => [] // ← Valeur par défaut
    }
});

const search = ref("")
const emit = defineEmits(["searchTab"])

// Calcul de la recherche
const searchTab = computed(() => {
    if (!search.value.trim()) {
        return props.newTask
    }
    return props.newTask.filter(task =>
        task.title?.toLowerCase().includes(search.value.toLowerCase())
    )
})

// Émettre les résultats
watch(() => [...searchTab.value], (newResults) => {
    console.log("🔍 Envoi des résultats :", newResults)
    emit("searchTab", newResults)
}, { immediate: true })
</script>

<template>
    <div class="input-search">
        <div><img :src="searchFile" alt="Search Icon"></div>
        <input type="text" placeholder="Recherchez une tâche..." v-model="search">
        <div @click="search = ''" class="cursor-pointer">
            <img :src="refresh" alt="Reset search">
        </div>
    </div>

</template>

<style scoped>
.input-search {
    display: flex;
    align-items: center;
    background-color: var(--primary-color);
    height: 40px;
    border-radius: 10px;
    padding-inline: 5px;
    padding-block: 2px;
}

.input-search img {
    height: 30px;
    color: var(--secondary-color);
}

.input-search input {
    background-color: var(--primary-color);
    width: 100%;
    padding-left: 15px;
    outline: none;
    border: none;
    color: var(--quaternary-color);
    font-weight: bold;
    font-size: medium;
}

.cursor-pointer {
    cursor: pointer;
}
</style>