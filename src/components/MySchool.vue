<template>
  <div>
    <h2>School Name: {{ name | mySlice }}</h2>
    <h2>School Address: {{ address }}</h2>
  </div>
</template>

<script>
  export default {
    name: 'MySchool',
    data() {
      return {
        name: 'HHU-college',
        address: 'NanJing',
      }
    }
  }
</script>