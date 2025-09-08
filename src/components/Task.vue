<script setup>
const props = defineProps({
    newTask: Array
})




</script>


<template>
    

   <div class="info-task border-radius" v-for="(el, i) in props.newTask" :key="i">
  <div class="flex-rows">
    <h4>{{ el.title }}</h4> 
    <div class="delete cursor-pointer">X</div>
  </div>

  <p>{{ el.comment }}</p> 
  

  <!-- Importance -->
  <div class="flex-rows">
    <div>
      <input type="radio" :name="'importance-' + i" value="aFaire" v-model="el.importance">
      <label>A faire</label>
    </div>
    <div>
      <input type="radio" :name="'importance-' + i" value="important" v-model="el.importance">
      <label>Imp</label>
    </div>
    <div>
      <input type="radio" :name="'importance-' + i" value="urgent" v-model="el.importance">
      <label>Urgent</label>
    </div>
  </div>

  <!-- Statut -->
  <div class="flex-rows">
    <div>
      <input type="radio" :name="'statut-' + i" value="enCours" v-model="el.statut">
      <label>En cours</label>
    </div>
    <div>
      <input type="radio" :name="'statut-' + i" value="terminee" v-model="el.statut">
      <label>Terminée</label>
    </div>
  </div>
</div>


</template>


<style scoped>
.info-task{
    height: 160px ;
    display: flex;
    flex-direction: column;
    justify-content: space-around;
    padding: 7px;
    gap: 10px;
    background-color: var(--primary-color);
}

.delete{
    color: red;
    border-radius: 50%;
    width: 22px;
    height: 22px;
    display: flex;
    align-items: center;
    justify-content: center;
    background-color: var(--secondary-color);
}
</style>