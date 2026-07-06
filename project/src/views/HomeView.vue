<template>
<div >
  <ComponentsBar />
  <ComponentsDetail />
  <ComponentsService />
  <ComponentsComment />
  <ComponentsOpen />
  <ComponentsPhoto />
  <ComponentsFooter />


</div>
</template>

<script setup>
import ComponentsBar from "../components/ComponentBar.vue";
import ComponentsDetail from "../components/ComponentDetail.vue"
import ComponentsService from "../components/ComponentService.vue"
import ComponentsComment from "../components/ComponentComment.vue"
import ComponentsFooter from "../components/ComponentFooter.vue"
import ComponentsOpen from "../components/ComponentOpen.vue"
import ComponentsPhoto from "../components/ComponentPhoto.vue"

</script>

<style>

body {
  margin: 0;
  padding: 0;
}


#app {
  font-family: Avenir, Helvetica, Arial, sans-serif;
  -webkit-font-smoothing: antialiased;
  -moz-osx-font-smoothing: grayscale;
  text-align: center;
  color: #2c3e50;
  background-color: #F8EDE3;
}



nav a {
  font-weight: bold;
  color: #000000;
}

</style>
