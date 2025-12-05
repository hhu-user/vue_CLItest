<template>
  <div class="todo-footer" v-show="total">
    <label>
      <!-- <input type="checkbox" :checked="isAllChecked" @change="checkAll" /> -->
      <!-- 下面用计算属性实现 -->
      <input type="checkbox" v-model="isAllChecked" />
    </label>
    <span>
      <span>已完成{{ doneTotal }}</span> / 全部{{ total }}
    </span>
    <button class="btn btn-danger" @click="clearDone">清除已完成任务</button>
  </div>
</template>

<script>
  export default {
    name: 'MyFooter',
    props: ['todos', 'checkAllTasks', 'clearCompleted'],
    computed: {
      // 计算属性要被修改时必须设置set函数
      isAllChecked: {
        get() {
          return this.doneTotal === this.total && this.total > 0
        },
        set(value) {
          this.checkAllTasks(value)
        },
      },
      doneTotal() {
        return this.todos.reduce((pre, cur) => (pre += cur.done ? 1 : 0), 0)
      },
      total() {
        return this.todos.length
      },
    },
    methods: {
      // checkAll(ev) {
      //   this.checkAllTasks(ev.target.checked)
      // },
      clearDone() {
        this.clearCompleted()
      },
    },
  }
</script>

<style lang="scss" scoped>
  /*footer*/
  .todo-footer {
    height: 40px;
    line-height: 40px;
    padding-left: 6px;
    margin-top: 5px;
  }

  .todo-footer label {
    display: inline-block;
    margin-right: 20px;
    cursor: pointer;
  }

  .todo-footer label input {
    position: relative;
    top: -1px;
    vertical-align: middle;
    margin-right: 5px;
  }

  .todo-footer button {
    float: right;
    margin-top: 5px;
  }
</style>