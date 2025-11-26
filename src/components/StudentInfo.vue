<template>
    <div>
        <h1>{{ msg }}</h1>
        <h2>Student Name: {{ name }}</h2>
        <h2>Student Age: {{ myAge + 2 }}</h2>
        <h2>Student Gender: {{ gender }}</h2>
        <!-- 不推荐修改传入的属性，页面数据会跟着变，但控制台也会报错 -->
        <button @click="updateAge">Try to mutate prop</button>
    </div>
</template>

<script>
export default {
    name: "StudentInfo",
    data() {
        return {
            msg: "I am a student in HHU.",
            // 但是可以通过配置新数据接收对应数据
            myAge: this.age
        }
    },
    methods: {
        updateAge() {
            // 然后修改新数据，并呈现新数据，达到相同效果
            this.myAge++
        }
    },

    // 用props承接传入的数据
    // 1.简单声明接收
    // props: ["name", "age", "gender"]    
    // 2.接收的同时对数据进行类型限制
    // props: {
    //     name: String,
    //     age: Number,
    //     gender: String
    // }
    // 3.最完整的写法
    props: {
        name: {
            type: String,
            required: true
        },
        age: {
            type: Number,
            default: 18
        },
        gender: {
            type: String,
            required: true
        }
    }
}
</script>