<template>
  <div class="show-box">
    <p><strong>{{ booking.name }}</strong> — {{ booking.phone }}</p>
    <p>{{ booking.day }}</p>
    <p>{{ formatTime(booking.time) }}</p>
  </div>
</template>

<script>
export default {
  name: "BookingResult",
  props: {
    booking: {
     
      required: true
    }
  },
  methods: {
    formatTime(t) {
      if (!t) return "";
      return t.slice(0, 5);
    }
  }
}
</script>

<style scoped>
.show-box {
  margin-top: 25px;
  background: #ffffff;
  padding: 15px;
  border-radius: 10px;
  border: 1px solid #f2e2d5;
  font-family: "Prompt", sans-serif; 
}
</style>