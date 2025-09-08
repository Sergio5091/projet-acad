<script setup>
import FooterLayout from './FooterLayout.vue';
import HeaderLayout from './HeaderLayout.vue';
import MainLayout from './MainLayout.vue';
import { ref } from 'vue'

const showModal = ref(false);
const originalTasks = ref([])  // ← Source originale (NE CHANGE PAS)
const displayedTasks = ref([]) // ← Tâches à afficher (PEUT CHANGER)
const infos = ref()

const toggleModal = () => {
    showModal.value = !showModal.value;
}

function staTask(e){
    infos.value = e 
}

function newTsk(e) {
  originalTasks.value = e       // ← Garde la source originale
  displayedTasks.value = e      // ← Affiche toutes les tâches au début
}

function filtertTab(e) {
   displayedTasks.value = e     // ← Modifie seulement l'affichage
}
</script>

<template>
    <div>
        <!-- Passe originalTasks qui ne change jamais -->
        <HeaderLayout :newTask="originalTasks" @searchTab="filtertTab"/>
    </div>
    <div>
        <!-- Passe displayedTasks qui peut être filtré -->
        <MainLayout 
            :displayModal="showModal" 
            :tasks="displayedTasks"
            @close-form="toggleModal" 
            @staTask="staTask" 
            @tabTask="newTsk"
        />
    </div>
    <div>
        <FooterLayout @showModalFooter="toggleModal" :infos="infos" />
    </div>
</template>