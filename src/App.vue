<template>
  <div class="app">
    <h2>{{ msg }}</h2>
    <!-- 通过父组件给子组件传递函数类型的props实现子向父传递数 -->
    <MySchool :getSchoolName="getSchoolName" />
    <hr />
    <!-- 通过父组件给子组件绑定自定义事件实现子向父传递数据 -->
    <!-- <StudentInfo v-on:myMethod="getStudentName" /> -->
    <StudentInfo @myMethod="getStudentName" @demo="demo1" />
    <!-- 自定义事件的另一种写法，但由于Vue3移除了$on，不学了 -->
    <!-- <StudentInfo ref="getStudentName" /> -->
  </div>
</template>

<script>
  import MySchool from './components/MySchool'
  import StudentInfo from './components/StudentInfo'

  export default {
    name: 'App',
    components: {
      MySchool,
      StudentInfo,
    },
    data() {
      return {
        msg: "HELLO"
      }
    },
    methods: {
      getSchoolName(name) {
        console.log("the school name is:", name)
      },
      getStudentName(name) {
        console.log("the student name is:", name)
      },
      demo1() {
        console.log("demo1 is called")
      }
    }
  }
</script>

<style>
  .app {
    background-color: #ddd;
    padding: 5px;
  }

  button {
    padding: 5px;
    border: 1px solid #ddd;
    border-radius: 5px;
    color: #444;
    font-weight: 700;
  }
  
  button:hover {
    background-color: #ddd;
    cursor: pointer;
  }
</style>