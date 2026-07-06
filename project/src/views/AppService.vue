<template>
<div>
  <BladRoom />
  <ConTent />
  <ComponentFooter/>
  
 
</div>
  
  
</template>


<script setup>
import BladRoom from '../components/BladRoom.vue';
import ConTent from '../components/ConTent.vue';
import BookingResult from '../components/BookingResult.vue';
import ComponentFooter from '../components/ComponentFooter.vue';

</script>

<style>

body {
  margin: 0;
  padding: 0;
  background-color: #f7f3e8; 
  min-height: 100vh;
  display: flex;
  justify-content: center;
  align-items: flex-start;
}

#app {
  width: 100%;
}



</style>