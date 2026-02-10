<script setup>
import { ref } from 'vue'

// 0을 감싸는 "반응형 객체" 생성
// 0 => { value: 0 }
// vue가 값의 변경을 감시하기위해
const count = ref(0)
</script>

<template>
  <h1>Hello 12345</h1>
  <p>count: {{ count }}</p>

  // 클릭에 반응하고 count에 1씩 더하는 버튼 생성
  <button @click="count++">+1</button>
</template>

