<template>
    <div>
        <h2>StudentInfo Name: {{ name }}</h2>
        <h2>StudentInfo Age: {{ age }}</h2>
        <h2>StudentInfo Gender: {{ gender }}</h2>
    </div>
</template>

<script>
    export default {
        name: "StudentInfo",
        data() {
            return {
                name: "Tina",
                age: 21,
                gender: "female"
            }
        }
    }
</script>