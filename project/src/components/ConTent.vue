<template>
  <div class="container">

    <h2 class="title">กรอกข้อมูลการจอง</h2>

    <div class="form-box">
      <div class="input-row">
        <span class="icon">👤
</span>
        <input v-model="name" placeholder="ชื่อ-สกุล" />
      </div>

      <div class="input-row">
        <span class="icon">📞
</span>
        <input v-model="phone" placeholder="เบอร์โทร" />
      </div>

      <div class="input-row">
        <span class="icon">🗓️
</span>
        <select v-model="day">
          <option disabled value="">วัน</option>
          <option>จันทร์</option>
          <option>อังคาร</option>
          <option>พุธ</option>
          <option>พฤหัส</option>
          <option>ศุกร์</option>
          <option>เสาร์</option>
          <option>อาทิตย์</option>
        </select>
      </div>

      <div class="input-row">
        <span class="icon">⏰
</span>
        <input type="time" v-model="time" />
      </div>

      <div class="btn-row">
        <button class="btn-back">ย้อนกลับ</button>
        <button class="btn-ok" @click="submitBooking">ตกลง</button>
      </div>
    </div>

    <BookingResult 
      v-if="submitted" 
      :booking="booking" 
    />

  </div>
</template>

<script>

import BookingResult from './BookingResult.vue';

export default {
 
  components: {
    BookingResult
  },
  data() {
    return {
      name: "",
      phone: "",
      day: "",
      time: "",
      submitted: false,
      booking: {}
    }
  },
  methods: {
    submitBooking() {
      this.booking = {
        name: this.name,
        phone: this.phone,
        day: this.day,
        time: this.time
      };
      this.submitted = true;
    }

  }
}
</script>

<style scoped>

.container {
  width: 450px;
  margin: auto;
  font-family: "Prompt", sans-serif;
    margin-bottom: 50px;
    margin-top: 50px;
}

.title {
  text-align: center;
  margin-bottom: 15px;
}

.form-box {
  background: #e9d8c7;
  padding: 25px;
  border-radius: 10px;
}

.input-row {
  display: flex;
  align-items: center;
  background: white;
  padding: 8px 10px;
  border-radius: 8px;
  margin-bottom: 12px;
}

.icon {
  margin-right: 8px;
}

.input-row input,
.input-row select {
  border: none;
  width: 100%;
  font-size: 15px;
  outline: none;
  background: transparent;
}

.btn-row {
  margin-top: 20px;
  text-align: center;
}

.btn-back {
  background: #ff8b5b;
  border: none;
  padding: 8px 20px;
  border-radius: 20px;
  margin-right: 10px;
  cursor: pointer;
}

.btn-ok {
  background: #f2e9e4;
  border: none;
  padding: 8px 20px;
  border-radius: 20px;
  cursor: pointer;
}

</style>