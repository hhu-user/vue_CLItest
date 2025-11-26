<template>
    <div>
        <h1 v-text="msg" ref="title"></h1>
        <button @click="showDOM1">Print the Precious DOM</button>
        <MySchool ref="college"/>
        <button @click="showDOM2">Print the Precious DOM</button>
    </div>
</template>

<script>
    import MySchool from './components/MySchool'

    export default {
        name: "App",
        components: {
            MySchool
        },
        data() {
            return {
                msg: "Welcome to Study Vue!"
            }
        },
        methods: {
            showDOM1() {
                console.log(this.$refs.title)   // h1标签
            },
            showDOM2() {
                console.log(this.$refs.college) // School组件实例对象
            }
        }
    }
</script>