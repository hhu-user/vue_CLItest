<template>
  <div class="school">
    <h2 @click="getSchoolName(name)">School Name: {{ name }}</h2>
    <h2>School Address: {{ address }}</h2>
    <button @click="getSchoolName(name)">send school name to App</button>
  </div>
</template>

<script>
  export default {
    name: 'MySchool',
    data() {
      return {
        name: 'HHU',
        address: 'NanJing',
      }
    },
    props: ['getSchoolName']
  }
</script>

<style>
  .school {
    background-color: skyblue;
    padding: 5px;
  }
</style>