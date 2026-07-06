<template>
  <nav>

    <div class="bar">

    <div class="left">
      <i class="fi fi-ts-barber-pole"></i>
      <p class="name">Blade room |</p>
      <p>Crafting Confidence Daily</p>

    </div>


    <div class="right">
      <router-link to="/">Home</router-link>
      <router-link to="/service">Service</router-link>
      <router-view/>
    </div>
    
    </div>

<div class="image-wrapper">
  <img class="picture" src="https://files.gqthailand.com/uploads/how-to-get-haircut-1.jpg" alt="hero" />

  <div class="center-text">
    <p>Blade Room</p>
    <p class="salogan">Crafting Confidence Daily</p>
  </div>
</div>

  </nav>   
</template>


<script setup>
</script>

<style scoped>

i {
    font-size: 40px;
    color: black;
}


.bar {
  display: flex;
  justify-content: space-between; 
  align-items: center;
  padding: 10px 20px;
  
}

.left {
  display: flex;
  align-items: center;
  gap: 6px;
  padding-left:50px ;
}

.name {
  font-weight: 700;
}

.right {
  display: flex;
  gap: 70px;
  padding-right:100px ;
  
}

.right a {
  text-decoration: none;
  font-weight: 600;
  
}

.image-wrapper {
  position: relative;
  width: auto;
  height: 700px;

}

.picture {
  width: 100%;
  height: 100%;
  object-fit: cover;   
  border: none;        
  filter: brightness(60%) blur(1px); 
}

.center-text {
  position: absolute;
  top: 50%;
  left: 50%;
  transform: translate(50%, -50%);
  color: white;
  font-size: 80px;
  font-weight: 700;
}

.salogan {
  font-size: 30px;
  font-weight: 400;
  margin-top: 20px;
}

</style>

