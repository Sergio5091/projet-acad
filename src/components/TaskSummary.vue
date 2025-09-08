<script setup>
import CircleComponent from './CircleComponent.vue';

const props = defineProps({
  infos: Object
})
//affiche undefine
console.log("bien",props.infos); 


</script>

<template>
  <div class="panel" v-if="props.infos">
    <div class="globalTask">
      total : <span class="total-task">{{ 
        (props.infos.afaire || 0) + 
        (props.infos.imp || 0) + 
        (props.infos.urg || 0) 
      }}</span>
    </div>
    <div class="recap">
      <div class="flex-rows">
        <div class="flex-rows">
          <CircleComponent bgColor="blue"/>
          <span>A faire</span>
          <span class="statut">{{ props.infos.afaire || 0 }}</span>
        </div>
        <div class="flex-rows">
          <CircleComponent bgColor="yellow"/>
          <span>Imp</span>
          <span class="statut">{{ props.infos.imp || 0 }}</span>
        </div>
        <div class="flex-rows">
          <CircleComponent bgColor="red"/>
          <span>Urgent</span>
          <span class="statut">{{ props.infos.urg || 0 }}</span>
        </div>
      </div>
      <div class="flex-rows">
        <div class="flex-rows">
          <CircleComponent bgColor="orange"/>
          <span>En cours</span>
          <span class="statut">{{ props.infos.enCours || 0 }}</span>
        </div>
        <div class="flex-rows">
          <CircleComponent bgColor="green"/>
          <span>Terminée</span>
          <span class="statut">{{ props.infos.termine || 0 }}</span>
        </div>
      </div>
    </div>
  </div>
  <div v-else class="panel">
    <p>⏳ Chargement des statistiques...</p>
  </div>
</template>
 
 
<style scoped>
.panel{
    padding: 8px;
    background-color: var(--primary-color);
    width: 75%;
    margin: 7px;
}
.globalTask{
text-align: center;
font-size: 1.2rem;
text-transform: uppercase;
}
 
.statut{
    font-weight: bold;
 color: var(--tertiary-color);
}
 
</style>