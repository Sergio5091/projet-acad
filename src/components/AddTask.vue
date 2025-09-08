<script setup>
import { ref } from 'vue'

// fermer l'ajout des taches
const emit = defineEmits(["close-form","ajouterTache"])

const closeForm = () => {
    emit("close-form");

}
// Récuperer les informations de la nouvelle tâche
const titleTask = ref('')
const comTask = ref('')
const importance = ref('')
const statut = ref('')
function newTask() {
  emit("ajouterTache", {
    title: titleTask.value,
    comment: comTask.value,
    importance: importance.value,
    statut: statut.value
  })
      emit("close-form");
      console.log("qfk,mg",{
    title: titleTask.value,
    comment: comTask.value,
    importance: importance.value,
    statut: statut.value
  });
      

}







</script>

<template>
    <div class="add-container position">
        <div class="fermeModal cursor-pointer" @click="closeForm()"></div>

        <form class="container flex-col gap-16" @submit.prevent="newTask">
            <div class="flex-column">
                <label for="title">
                    Titre
                </label>
                <input type="text" id="title" v-model="titleTask">
            </div>

            <div class="flex-column">
                <label for="comment">Commentaire</label>
                <textarea id="comment" rows="6" cols="25" v-model="comTask"> </textarea>
            </div>

            <div class="flex-rows">
                <div>
                    <label>
                        <input type="radio" name="importance" value="aFaire" v-model="importance">
                        <span>A faire</span>
                    </label>
                </div>
                <div>
                    <label>
                        <input type="radio" name="importance" value="important" v-model="importance">
                        Important
                    </label>
                </div>
                <div>
                    <label for="urgent">
                        <input type="radio" id="urgent" name="importance" value="urgent" v-model="importance">
                        Urgent
                    </label>
                </div>
            </div>

            <div class="flex-rows">
                <div>
                    <label>
                        <input type="radio" name="statut" value="enCours" v-model="statut">
                        <span>En cours</span>
                    </label>
                </div>
                <div>
                    <label>
                        <input type="radio" name="statut" value="terminee" v-model="statut">
                        <span>Terminée</span>
                    </label>
                </div>
            </div>

            <button type="submit" class="button-41 ">Ajouter</button>
        </form>
    </div>
</template>


<style scoped>
.position {
    position: absolute;
    height: 100%;
    background-color: rgba(0, 0, 0, 0.289);
    top: 0;
    bottom: 0;
    right: 0;
    left: 0;
}


.add-container {
    display: flex;
    flex-direction: column;
    justify-content: center;
    align-items: center;
}

.error {
    background-color: bisque;
    padding: 5px 10px;
    font-size: 1.2rem;
    color: rgb(158, 47, 47);
    text-align: center;
    font-family: Cambria, Cochin, Georgia, Times, 'Times New Roman', serif;
    margin-bottom: 10px;
}

.msg {
    background-color: rgb(110, 110, 46);
    padding: 5px 10px;
    font-size: 1.2rem;
    color: rgb(146, 168, 186);
    text-align: center;
    font-family: Cambria, Cochin, Georgia, Times, 'Times New Roman', serif;
    margin-bottom: 10px;
}

.fermeModal {
    position: absolute;
    width: 30px;
    height: 30px;
    background-color: brown;
    color: white;
    font-size: 1.5rem;
    border-radius: 50%;
    top: 5px;
    right: 20px;
    z-index: 100;
    text-align: center;
}

.fermeModal::before {
    content: "X";
}

.container {
    position: relative;
    width: 320px;
    height: 400px;
    border-radius: 20px;
    padding: 40px;
    background: var(--primary-color);
}

.gap-16 {
    gap: 16px;
}

input,
textarea {
    outline: 0;
    padding-left: 10px;
    padding-block: 5px;
    font-size: 1rem;
    border-radius: 15px;
}

/* CSS */
.button-41 {
    background-color: initial;
    background-image: linear-gradient(-180deg, #00D775, #00BD68);
    border-radius: 5px;
    box-shadow: rgba(0, 0, 0, 0.1) 0 2px 4px;
    color: #FFFFFF;
    cursor: pointer;
    display: inline-block;
    font-family: Inter, -apple-system, system-ui, Roboto, "Helvetica Neue", Arial, sans-serif;
    height: 44px;
    line-height: 44px;
    outline: 0;
    padding: 0 20px;
    pointer-events: auto;
    position: relative;
    text-align: center;
    touch-action: manipulation;
    user-select: none;
    -webkit-user-select: none;
    vertical-align: top;
    white-space: nowrap;
    width: 100%;
    z-index: 9;
    border: 0;
    font-size: 1.5rem;
    font-weight: bold;
}

.button-41:hover {
    background: #00bd68;
}
</style>
