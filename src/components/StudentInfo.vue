<template>
  <div class="student">
    <h2>Student Name: {{ name }}</h2>
    <h2>Student Gender: {{ gender }}</h2>
    <button @click="sendStudentName(name)">send student name to App</button>
    <button @click="unbindEvent">解绑事件</button>
    <button @click="destroyComponent">销毁当前组件的实例</button>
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
      sendStudentName() {
        // 使用$emit触发StudentInfo实例对象身上的自定义事件
        this.$emit("myMethod", this.name)

        // 组件绑定原生事件要使用$emit触发
        this.$emit("click")
      },
      unbindEvent() {
        // 解绑一个自定义事件
        // this.$off("myMethod")

        // 解绑多个自定义事件
        this.$off(["myMethod", "demo"])

        // 解绑所有自定义事件
        // this.$off()
      },
      destroyComponent() {
        // 销毁当前组件的实例
        this.$destroy() //销毁后，组件实例上的所有事件监听器都会被移除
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