<script setup>
import ButtonAddTask from '@/components/ButtonAddTask.vue';
import TaskSummary from '@/components/TaskSummary.vue';
const emit = defineEmits(["showModalFooter"]);
const showModalFooter = () => {
    emit("showModalFooter");
}
const props = defineProps({
     infos: Object
})



</script>


<template>


    <div class="container-footer">

        <div class="wrapper-element">
            <TaskSummary :infos="props.infos"/>
            <!-- ke peux le faire avec un parametre qui va prendre value en param -->
            <ButtonAddTask @showModal="showModalFooter"/>
        </div>

    </div>

</template>


<style scoped>
.container-footer {
   padding-top: 10px;


   
}
 
.wrapper-element {
   border-top: 3px solid var(--quaternary-color);
   display: flex;
   justify-content: space-around;
   align-items: center;
   padding-inline: 5px;
   margin-top: 10px;
   border-radius: 50px;
   padding-top: 10px;

}


</style>