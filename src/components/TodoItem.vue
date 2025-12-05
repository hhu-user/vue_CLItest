<template>
  <div>
    <li>
      <label>
        <input
          type="checkbox"
          :checked="todo.done"
          @click="handleCheck(todo.id)"
        />
        <!-- 另一种实现方法；但是改变了props传入的数据，所以不推荐 -->
        <!-- <input
          type="checkbox"
          v-model="todo.done"
        /> -->
        <span>{{ todo.title }}</span>
      </label>
      <button class="btn btn-danger" style="display: none">删除</button>
    </li>
  </div>
</template>

<script>
  export default {
    name: 'TodoItem',
    // 声明接收todo对象
    props: ['todo', 'checkToogle'],
    methods: {
      handleCheck(id) {
        this.checkToogle(id)
      }
    }
  }
</script>

<style lang="scss" scoped>
  /*item*/
  li {
    list-style: none;
    height: 36px;
    line-height: 36px;
    padding: 0 5px;
    border-bottom: 1px solid #ddd;
  }

  li label {
    float: left;
    cursor: pointer;
  }

  li label li input {
    vertical-align: middle;
    margin-right: 6px;
    position: relative;
    top: -1px;
  }

  li button {
    float: right;
    display: none;
    margin-top: 3px;
  }

  li:before {
    content: initial;
  }

  li:last-child {
    border-bottom: none;
  }
</style>