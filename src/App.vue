<template>
  <div class="app">
    <h2>{{ msg }}</h2>
    <h2>学生姓名是：{{ studentName }}</h2>
    <!-- 通过父组件给子组件传递函数类型的props，实现子向父传递数 -->
    <MySchool :getSchoolName="getSchoolName" />
    <hr />
    <!-- 通过父组件给子组件绑定自定义事件，实现子向父传递数据 -->
    <!-- <StudentInfo v-on:myMethod="getStudentName" /> -->
    <!-- 使用native修饰符给组件绑定原生事件 -->
    <StudentInfo @myMethod="getStudentName" @demo="demo1" @click.native="originalDemo"/>

    <!-- 自定义事件的另一种写法，但由于Vue3移除了$on，不学了 -->
    <!-- <StudentInfo ref="StudentInfo" /> -->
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
        msg: "HELLO",
        studentName: ''
      }
    },
    methods: {
      getSchoolName(name) {
        console.log("the school name is:", name)
      },
      getStudentName(name) {
        console.log("the student name is:", name)
        this.studentName = name
      },
      demo1() {
        console.log("demo1 is called")
      },
      originalDemo() {
        console.log("originalDemo is called")
      }
    },
    mounted() {
      // 测试自定义事件的另一种写法
      // this.$refs.StudentInfo.$on('myMethod', this.getStudentName)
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