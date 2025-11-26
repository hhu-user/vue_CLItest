export default {
  install(Vue) {
    // console.log("running")
    Vue.filter("mySlice", function(value) {
      // console.log("slice running")
      return value.slice(0, 3)
    })

    Vue.directive("fbind", {
      bind(el, binding) {
        el.value = binding.value
      },
      inserted(el, value) {
        el.focus()
      },
      update(el, binding) {
        el.value = binding.value
      }
    })

    Vue.mixin({
      data() {
        return {
          x: 100,
          y: 390
        }
      }
    })

    Vue.prototype.hello = () => {alert("Hello!")}
  }
}