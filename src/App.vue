<template>
    <div>
        <StudentInfo name="Alice" :age="18" gender="female"/>
    </div>
</template>

<script>
    import StudentInfo from './components/StudentInfo'

    export default {
        name: "App",
        components: {
            StudentInfo
        }
    }
</script>