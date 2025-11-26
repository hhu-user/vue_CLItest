<template>
    <div class="school">
        <h2>School Name: {{ name }}</h2>
        <h2>School Address: {{ address }}</h2>
    </div>
</template>

<script>
    export default {
        name: "MySchool",
        data() {
            return {
                name: "HHU",
                address: "NanJing"
            }
        }
    }
</script>

<style lang="scss" scoped>
    .school {
        background-color: gray;
    }
</style>