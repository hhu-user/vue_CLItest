<template>
  <div class="student">
    <h2>Student Name: {{ name }}</h2>
    <h2>Student Gender: {{ gender }}</h2>
    <button @click="getStudentName(name)">send student name to App</button>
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
      getStudentName() {
        // 使用$emit触发StudentInfo实例对象身上的自定义事件
        this.$emit("myMethod", this.name)
      }
    }
  }
</script>

<style scoped>
  .student {
    background-color: orange;
    padding: 5px;
    margin-top: 30px;
  }
</style>