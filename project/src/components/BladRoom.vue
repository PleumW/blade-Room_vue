<template>
  <nav>
    <div class="bar">

    <div class="left">
      <p class="name">Blade room |</p>
      <p>Sharper cuts. Bolder you</p>
    </div>


    <div class="right">
      <router-link to="/">Home</router-link>
      <router-link to="/service">Service</router-link>
      <router-view/>
    </div>
    
    </div>

<div class="image-wrapper">
  <img class="picture" src="https://i0.wp.com/www.iurban.in.th/wp-content/uploads/2014/07/Harrys_Barbershop_BFerry-HiRes-1-1.jpg" alt="hero" />

  <div class="center-text">
    Service
  </div>
</div>

  </nav>   
</template>


<script setup>
</script>

<style scoped>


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
  transform: translate(-50%, -50%);
  color: white;
  font-size: 80px;
  font-weight: 700;
}

</style>