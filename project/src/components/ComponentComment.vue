<template>
  <div class="comment-container">
    <link rel='stylesheet' href='https://cdn-uicons.flaticon.com/3.0.0/uicons-regular-rounded/css/uicons-regular-rounded.css'>
    <p class="feel">บอกความรู้สึกของคุณให้กับเรา</p>

    <div class="comment-input-box">
      <i class="fi fi-rr-comment-alt"></i>
      <input
        v-model="newComment"
        type="text"
        placeholder="บอกความรู้สึกที่คุณอยากจะบอกเราได้ที่นี่"
        class="input"
      />
      <button @click="addComment" class="send-btn">ส่ง</button>
    </div>

    <div class="comment-list">
      <div
        v-for="(comment, index) in comments"
        :key="index"
        class="comment-item"
      >
        {{ comment }}
      </div>
    </div>
  </div>
</template>
+
<script setup>
import { ref } from 'vue'

const newComment = ref('')
const comments = ref([])

const addComment = () => {
  if (newComment.value.trim() !== '') {
    comments.value.push(newComment.value)
    newComment.value = ''
  }
}
</script>

<style scoped>


i {
    font-size: 30px;
    color: black;
    margin-right: 10px;
}

.feel {
    font-size: 40px;
    margin-bottom: 20px;
    
} 

.comment-container {
  text-align: center;
  padding: 20px;
  margin-top: 150px;
  font-size: 20px;
}


.comment-input-box {
  display: flex;
  align-items: center;
  gap: 10px;
  max-width: 800px;
  margin: auto;
  padding: 18px;
  background: #f0ebe6;
  border-radius: 15px;
}

.input {
  flex: 1;
  padding: 12px 15px;
  background: #d9ccab;
  border: none;
  outline: none;
  border-radius: 12px;
  font-size: 15px;
}


.send-btn {
  padding: 10px 16px;
  background: #d0c19c;
  border: none;
  border-radius: 10px;
  cursor: pointer;
}
.send-btn:hover { background: #c3b28c; }


.comment-list {
  margin-top: 25px;
  display: flex;
  gap: 12px;
  padding-bottom: 10px;
  overflow-x: auto;
  scrollbar-width: thin;
}



.comment-item {
  min-width: 250px;
  max-width: 250px;
  padding: 14px;
  background: #e7ddc8;
  border-radius: 12px;
  text-align: left;
}
</style>

