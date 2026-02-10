<script setup>
import { useRoute} from "vue-router";

const route = useRoute()
const id = route.params.id
</script>

<template>
<div>
  <h1>상세 페이지</h1>
  <p>선택한 아이템 ID: </p>
</div>
</template>

<style scoped>

</style>