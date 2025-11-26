<template>
  <div class="demo">
    <h2>Student Name: {{ name }}</h2>
    <h2>Student Gender: {{ gender }}</h2>
  </div>
</template>

<script>
  export default {
    name: 'StudentInfo',
    data() {
      return {
        name: 'John',
        gender: 'male',
      }
    }
  }
</script>

<style scoped>
  .demo {
    background-color: orange;
  }
</style>