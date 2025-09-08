<script setup>
import { ref } from 'vue'
  
  import {reactive} from "vue"
  
  const counter =reactive({
    couunt : 0,
    message: 'Hello',
    name : 'Wariss'
                   })
  
     const date= ref(new Date())
		  const see= ref('message')
      
      const data=reactive({
        nom: "Wariss",
        Prenom:"BADA",
        Motdepasse:"admis"
      })
      
      const years = ref(new Date().getFullYear())
// logique du composant
// déclarez du state réactif ici.
</script>
	<p>
    Au dessus de P
</p>
<template>
  <h1>Rendez moi dynamique!</h1>
  
  <p>
    Un paragraphe dans le template
  </p>
  <p>
    Aujourd'hui c'est {{date}}
  </p>
  <p>
    {{counter.message}} Wariss
  </p>
  <p>
    Je m'appele {{data.nom.toUpperCase()}} {{data.Prenom.toLowerCase()}} et je suis à Highfive
  </p>
  <p>
    Nous sommeen l'an {{years}}
  </p>
</template>
<style>
  p{
    color:blue;
  }
</style>
//


<script setup>
import { ref } from 'vue'

  
const btnclass=ref('')
const count = ref(0)

function genenumber(){
 count.value= Math.floor(Math.random() * 100);
  	if(count.value %2==0){
    btnclass.value="paire"
  }else{
     btnclass.value="impaire"
  }
}


function increment() {
  // met à jour le state du component
  count.value++

}
  function decrement() {
  // met à jour le state du component
    if(count.value<=0){
      return;
    }else{
      count.value--
    }
  

}
  
</script>

<template>
  <!-- rendez ce bouton fonctionnel -->
<!--   <button>Count à: {{ count }}</button> -->

<div style="text-align:center">
  <input >
    <div>
      <button v-on:click="genenumber" :class="btnclass">Count à:{{ count }}</button>
 	 	</div>
  	<div>
      
 		</div>
    <div>
        <button v-on:click="increment" >Increment</button>
        <button v-on:click="decrement" >Decrement</button>
    </div>
</div>
</template>
<style>
  .paire{
    color:green;
  }
  
   .impaire{
    color:blue;
  }
  button{
    margin:15px;
    padding:5px 15px;
    border-radius:10px;
    border:1px solid black;
    cursor:pointer;
    background-color:white;
  }


</style>




///02

<script setup>
import { ref } from 'vue'
import {reactive} from "vue"
  
const btnclass=ref('')
const count = ref(0)

function genenumber(){
 count.value= Math.floor(Math.random() * 100);
  	if(count.value %2==0){
    btnclass.value="paire"
  }else{
     btnclass.value="impaire"
  }
}


function increment() {
  // met à jour le state du component
  count.value++

}
  function decrement() {
  // met à jour le state du component
    if(count.value<=0){
      return;
    }else{
      count.value--
    }
}
  

  
  

const inputform = ref("inputestyle") 
const texte = ref("")
function addinput(e) {
  texte.inp = e.target.value
}
</script>

<template>
  <!-- rendez ce bouton fonctionnel -->
<!--   <button>Count à: {{ count }}</button> -->

<div style="text-align:center">
  
  <input :id="inputform" v-model="texte" />
    <h1>{{ texte.split('').reverse().join('') }}</h1>
    <div>
      <button v-on:click="genenumber" :class="btnclass">Count à:{{ count }}</button>
 	 	</div>
  	
    <div>
        <button v-on:click="increment" >Increment</button>
        <button v-on:click="decrement" >Decrement</button>
    </div>
</div>
</template>
<style>
  .paire{
    color:green;
  }
  
   .impaire{
    color:blue;
  }
  button{
    margin:15px;
    margin-top:1px;
    padding:5px 15px;
    border-radius:10px;
    border:none;
    cursor:pointer;
    color:white;
    background-color:gray;
  }
  button:hover


</style>

//Vif

<script setup>
import { ref } from 'vue'
  import { reactive } from 'vue'

const text = ref('')

function onInput(e) {
  text.value = e.target.value
}
  const fidel = ref('')

function Input(i) {
  fidel.value = i.target.value
}
  
  const situation = ref("")
  
  function mysituation(my){
    situation.value=my.target.value
  }
  
  const textarea=ref("")
  function area(a){
    textearea.value=a.target.value
  }
  
  const soumis=ref(true)
  
  function soumission(){
    
  }
  
  const afficher=ref(true)
  
  function fichier(){
    
  }
</script>

<template>
  <fieldset>
    <legend><h2>Formulaire </h2></legend>
    
      <form @sublit="soumission" :value="soumis">
      <h5>
    Quelle âge avez vous ?
  </h5>
  <input value="Entrez le Nom de Votre pièce?" :value="texte" @input="onInput" type="radio" name="name">
  <label>Au monis 18ans</label><br>
    <input value="Entrez le Nom de ton papa" v-model="text"  type="radio" name="name">
  <label> moins DE 18ans</label>
  <p>{{ text }}</p> 
  <textarea v-model="textarea"></textarea>
        <h6>
          {{textarea}}
        </h6>
  
    <h5>
    Quelle est votre Situatiob matrimonial ?
  </h5>
   <input value="Le nom du conjoint(e)?" :value="fidel" @input="Input" type="checkbox" name="chek">
  <label>Marié</label><br>
  <input value="Pourquoi êres vous Célibataire ?" :value="fidel" @input="Input"  type="checkbox" name="chek">
  <label>Célibataire</label>
  <p>{{ fidel}}</p> 
  <div>
    <input placeholder="Entrez ici" :value="situation" @input="mysituation">
    <h3>
      {{situation}}
    </h3>
  </div>
        <input type="submit" value="Enregistrez !!">
        
  </form>
    
  </fieldset>
<div v-if="afficher=='true'">
  <h4>
    Voici vos information : 
  </h4>
    votre Numero de pièce :{{textarea}} <br>
    Votre Situatio matrimoniale : {{situation}}
</div>

</template>
