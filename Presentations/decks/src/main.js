import '@fontsource-variable/gabarito/wght.css'
import '@fontsource-variable/jetbrains-mono/wght.css'
import './engine/base.css'
import { createApp } from 'vue'
import Deck from './engine/Deck.vue'
import deck from '#deck'

document.title = deck.title
createApp(Deck, { deck }).mount('#deck')
