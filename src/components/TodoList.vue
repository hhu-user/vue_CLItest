<template>
  <div>
    <ul class="todo-main">
      <!-- 利用todo参数向item传参 -->
      <TodoItem v-for="task in todos" :key="task.id" :todo="task" />
    </ul>
  </div>
</template>

<script>
  import TodoItem from './TodoItem.vue'

  export default {
    name: 'TodoList',
    components: { TodoItem },
    data() {
      return {
        todos: [
          { id: "001", title: "学前端", done: true },
          { id: "002", title: "吃维生素", done: true },
          { id: "003", title: "喝口服液", done: true },
          { id: "004", title: "护肤", done: false }
        ]
      }
    }
  }
</script>

<style lang="scss" scoped>
  /*main*/
  .todo-main {
    margin-left: 0px;
    border: 1px solid #ddd;
    border-radius: 2px;
    padding: 0px;
  }

  .todo-empty {
    height: 40px;
    line-height: 40px;
    border: 1px solid #ddd;
    border-radius: 2px;
    padding-left: 5px;
    margin-top: 10px;
  }
</style>
