/*
페이지 들어오면 데이터 가져오기
목록으로 뿌리기 클릭 이벤트 걸기
*/

<script setup>
import {ref} from 'vue'
import {items} from '../data/item.js'

// ref로 감싸서 반응형 상태
// 객체를 반응형 데이터로 변환
const itemList = ref(items)
</script>

<template>
  <div id="app">
    <li v-for="item in itemList"
        :key="item.id"
        @click="goDetail(item.id)">
      {{ item.name }}
    </li>
  </div>
</template>

<style scoped>

</style>