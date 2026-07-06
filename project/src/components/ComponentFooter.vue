<template>

<div class="footer">
    <link rel='stylesheet' href='https://cdn-uicons.flaticon.com/3.0.0/uicons-thin-straight/css/uicons-thin-straight.css'>
    <link rel='stylesheet' href='https://cdn-uicons.flaticon.com/3.0.0/uicons-brands/css/uicons-brands.css'>

    <div calass="logo">
        <i class="fi fi-ts-barber-pole"></i>
        <p class="name">Blade room</p>
        <p class="salogan">Crafting Confidence Daily</p>
    </div>
    <div class="menu">
        <h2>Menu</h2>
      <router-link to="/">Home</router-link>
      <router-link to="/service">Service</router-link>
      <router-view/>

    </div>
    <div class="about">
        <p class="tel">Tel: 099-999-9999</p>
        <p>123/45 Moo 6 T.Thaweewattana A.Muang Chonburi 20000</p>
        <p>Facebook:Blade room</p>
        <p>Instagram:Blade_room</p>
        <p>Twitter: @Blade_room</p>
        </div>

        <div class="follow">
        <p>Follow us</p>
        <a href=""><i class="fi fi-brands-facebook " style="font-size:40px;"></i></a> 
       <a href=""><i class="fi fi-brands-instagram" style="font-size:40px;" ></i> </a>
       <a href=""><i class="fi fi-brands-twitter-alt-circle" style="font-size:40px;"></i></a>
        </div>

</div>

</template>


<script setup>


</script>

<style scoped>

.about {
    max-width: 300px;
    text-align: left;
}

.tel {
    font-weight: bold;
    font-size: 30px;
    text-align: left;
}

.salogan {
    font-weight: 400;
    padding-top: -20px;
}

.follow {
    display: flex;
    flex-direction: column;
    gap: 5px;
    font-size: 20px;
}

.follow a {
    text-decoration: none;
    color: black;
}


.logo {
    text-align: center;

}

i {
    font-size: 100px;
    color: black;
}

.name {
    font-size: 30px;
    font-weight: 700;
    margin-top: 10px;
}

.footer {
    display: flex;
    justify-content: space-around;
    background-color: #D3C0B0;
    padding: 50px 0;
}

.menu {
    display: flex;
    flex-direction: column;
    gap: 10px;
    font-size: 20px;
    text-align: left;
}

.menu a {
    text-decoration: none;
    color: black;
}


</style>
