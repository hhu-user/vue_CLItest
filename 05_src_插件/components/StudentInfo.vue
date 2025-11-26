<template>
  <div>
    <h2>Student Name: {{ name }}</h2>
    <h2>Student Gender: {{ gender }}</h2>
    <input type="text" v-fbind:value="name">
    <button @click="test">Test Hello</button>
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
    },
    methods: {
      test() {
        this.hello()
      }
    }
  }
</script>