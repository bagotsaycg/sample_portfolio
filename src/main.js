import { createApp } from 'vue'
import App from './App.vue'

// Import global CSS *after* third-party libraries
import 'bootstrap/dist/css/bootstrap.min.css'
import './assets/main.css'

// Correct Bootstrap JS import (needs `.js`)
import 'bootstrap/dist/js/bootstrap.bundle.min.js'

createApp(App).mount('#app')