<template>
  <div class="image-container">
    <img class="picture" src="https://i.pinimg.com/originals/1b/88/5c/1b885c5f8ba859f51e42777e67c16ed0.jpg" alt=""> 

    <div class="text">
      <p>มอบประสบการ์ที่ดีที่สุด</p>
      <p class="salogan">พร้อมดูแลคุณด้วยงานตัดที่พิถีพิถัน ใส่ใจทุกรายละเอียด และบริการที่มากกว่าแค่การตัดผม เรามอบทั้งสไตล์ คำแนะนำที่เหมาะกับคุณ และประสบการณ์การดูแลตัวเองแบบครบถ้วน เพื่อให้คุณออกไปอย่างดูดี คมเท่ และมั่นใจในแบบของตัวเอง</p>
    </div>

    <div class="Open">
        <p class="Hours">Opening Hours</p>
        <div class="day">
        <div>
        <p>Monday:10:00 am - 8:00 pm</p>
        <p>Tuesday:10:00 am - 8:00 pm</p>
        <p>Wednesday:10:00 am - 8:00 pm</p>
        </div>

        <div>
        <p>Thursday:10:00 am - 8:00 pm</p>
        <p>Friday:10:00 am - 8:00 pm</p>
        <p>Saturday:10:00 am - 6:00 pm</p>
        <p>Sunday:10:00 am - 6:00 pm</p>
        </div>
        </div>
    </div>
  </div>
</template>

<script setup>
</script>

<style scoped>
.image-container {
  position: relative;
  width: auto;
  height: 500px;
}


.Hours {
    font-size: 50px;
    margin-bottom: 10px;
    font-weight: bold;
}


.day {
    display: flex;
    margin-top: 10px;
    font-size: 12px;
    gap: 20px;
}

.Open {
    position: absolute;
    top: 50%;
    left: 70%;
    transform: translate(-50%, -50%);
    color: white;
    font-size: 24px;
    text-align: center;
    padding: 20px;
    border-radius: 15px;
    font-weight: bold;
    text-shadow: 2px 2px 10px rgba(0,0,0,0.7);
}

.picture {
  width: 100%;
  height: 100%;
  object-fit: cover;
  filter: grayscale(100%);
}


.text {
  position: absolute;
  top: 50%;
  left: 30%;
  transform: translate(-50%, -50%);
  color: white;
  font-weight: bold;
  text-shadow: 2px 2px 10px rgba(0,0,0,0.7);
  font-size: 70px;
  margin-top: -30px;

}

.salogan {
  font-size: 15px;
  max-width: 600px;
  line-height: 1.4;
  margin: 0 auto;
  word-wrap: break-word;
  margin-top: -40px;
}

</style>
