<template>
    <!-- 组件的结构 -->
    <div>
        <h2>Student Name: {{name}}</h2>
        <h2>Student Age: {{age}}</h2>
    </div>
</template>

<script>
    // 组件交互相关的代码
    export default {
        name: "StudentInfo",
        data() {
            return {
                name: "Tina",
                age: 21
            }
        }
    }
</script>