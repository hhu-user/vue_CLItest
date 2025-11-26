<template>
    <div>
        <h2 @click="showName">School Name: {{ name }}</h2>
        <h2>School Address: {{ address }}</h2>
    </div>
</template>

<script>
import {mixin} from '../mixin'
export default {
    name: "MySchool",
    data() {
        return {
            name: "HHU",
            address: "NanJing"
        }
    },
    mixins: [mixin]
}
</script>