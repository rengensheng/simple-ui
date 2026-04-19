import { createApp } from 'vue'
import FluentLiteUI from '../../src'
import '../../src/styles/index.scss'
import App from './App.vue'

const app = createApp(App)

app.use(FluentLiteUI)

app.mount('#app')