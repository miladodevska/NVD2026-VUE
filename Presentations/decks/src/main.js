import './engine/fonts.css'
import './engine/base.css'
import { createApp } from 'vue'
import Deck from './engine/Deck.vue'
import deck from '#deck'

document.title = deck.title
createApp(Deck, { deck }).mount('#deck')
