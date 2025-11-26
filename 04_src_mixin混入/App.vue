<template>
    <div>
        <MySchool />
        <hr>
        <StudentInfo />
    </div>
</template>

<script>
    import MySchool from './components/MySchool';
    import StudentInfo from './components/StudentInfo'

    export default {
        name: "App",
        components: {
            MySchool,
            StudentInfo
        }
    }
</script>