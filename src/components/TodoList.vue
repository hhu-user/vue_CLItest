<template>
  <div>
    <ul class="todo-main">
      <!-- 利用todo参数向item传参 -->
      <TodoItem
        v-for="task in tasks"
        :key="task.id"
        :todo="task"
        :checkToogle="checkToogle"
        :deleteTask="deleteTask"
      />
    </ul>
  </div>
</template>

<script>
  import TodoItem from './TodoItem.vue'

  export default {
    name: 'TodoList',
    components: { TodoItem },
    props: ['tasks', 'checkToogle', 'deleteTask'],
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