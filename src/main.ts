import { createApp } from 'vue'
import App from './App.vue'
import { createPinia } from 'pinia'
const pinia = createPinia()
import router from './router'
import 'vant/lib/index.css';
import { Toast, Popup, Loading, Area, Cascader, Picker } from 'vant';
import 'lib-flexible/flexible'
createApp(App).use(pinia).use(router).use(Toast).use(Picker).use(Popup).use(Loading).use(Area).use(Cascader).mount('#app')
