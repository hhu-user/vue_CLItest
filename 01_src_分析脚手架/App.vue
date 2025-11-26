<template>
    <div>
        <img src="./assets/logo.png" alt="logo">
        <MySchool/>
        <StudentInfo/>
    </div>
</template>

<script>
    import MySchool from './components/MySchool'
    import StudentInfo from './components/StudentInfo'

    export default {
        name: "App",
        components: {
            MySchool,
            StudentInfo
        }
    }
</script>

<style lang="scss" scoped>

</style>