<template>
    <div>
        <h2 @click="showName">Student Name: {{ name }}</h2>
        <h2>Student Gender: {{ gender }}</h2>
    </div>
</template>

<script>
import {mixin} from '../mixin'
export default {
    name: "StudentInfo",
    data() {
        return {
            name: "John",
            gender: "male"
        }
    },
    mixins: [mixin]
}
</script>