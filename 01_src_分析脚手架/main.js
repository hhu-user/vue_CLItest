// 引入Vue
import Vue from 'vue'
// 引入App组件（所有组件的父组件）
import App from './App.vue'

// 创建Vue实例vm
new Vue({
    // render: h => h(App),

    // 完整写法
    render(createElement) {
        return createElement(App)
    }
}).$mount("#app")