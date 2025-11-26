import Vue from 'vue'
import App from './App.vue'

Vue.config.productionTip = false

// 配置全局混合
import {mixin} from './mixin'
Vue.mixin(mixin)

new Vue({
    el: '#app',
    render: h => h(App)
})