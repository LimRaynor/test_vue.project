/*
페이지 들어오면 데이터 가져오기
목록으로 뿌리기 클릭 이벤트 걸기
*/

<script setup>
import {ref} from 'vue'
import {items} from '../data/item.js'
import {useRouter} from 'vue-router'

// ref로 감싸서 반응형 상태
// 객체를 반응형 데이터로 변환
const itemList = ref(items)
const router = useRouter()
// const goDetail = ref() 함수로 써야하는데 값으로 씀
const goDetail = (id) => {
  /*
  * goDetail이라는 이름의 상수를 만든다
  * id 하나를 받아서 실행되는 함수를 만든다
  * */
  router.push('/' + id) // 이동.이동명령 (이동할 주소)
}


</script>

<template>
  <div id="app">
    <!--    이 부분은 v-for로 itemList를 하나씩 반복해서
        각 요소를 item이라는 이름으로 사용하고,

        Vue가 구분할 수 있게 item.id를 key로 지정한다.

        그리고 사용자가 클릭하면 item.id를 인자로
        goDetail 함수를 실행한다.-->
    <li v-for="item in itemList"
        :key="item.id"
        @click="goDetail(item.id)">
      {{ item.name }}
    </li>
  </div>
</template>

<style scoped>

</style>