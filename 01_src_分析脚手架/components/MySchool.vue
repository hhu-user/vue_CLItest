<template>
    <!-- 组件的结构 -->
    <div class="demo">
        <h2>School Name: {{name}}</h2>
        <h2>School Address: {{address}}</h2>
        <button @click="showName">Show School Name</button>
    </div>
</template>

<script>
    // 组件交互相关的代码
    export default {
        name: "MySchool",
        data() {
            return {
                name: "HHU",
                address: "NanJing"
            }
        },
        methods: {
            showName() {
                alert(this.name)
            }
        }
    }
</script>

<style>
    /* 组件的样式 */
    .demo {
        background-color: orange;
    }
</style>