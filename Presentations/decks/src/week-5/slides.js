import { markRaw } from 'vue'
import Cover from '../engine/Cover.vue'
import Opener from '../engine/Opener.vue'
import Quiz from '../engine/Quiz.vue'
import Statement from '../engine/Statement.vue'
import StateStage from './stages/StateStage.vue'
import ThreeStage from './stages/ThreeStage.vue'
import TwiceStage from './stages/TwiceStage.vue'
import WhoStage from './stages/WhoStage.vue'
import KnownStage from './stages/KnownStage.vue'
import SaveStage from './stages/SaveStage.vue'
import FollowStage from './stages/FollowStage.vue'
import RefsStage from './stages/RefsStage.vue'
import CheckboxStage from './stages/CheckboxStage.vue'
import SurviveStage from './stages/SurviveStage.vue'
import GuardStage from './stages/GuardStage.vue'
import FinalStage from './stages/FinalStage.vue'
import EndStage from './stages/EndStage.vue'

const c9 = 'coral'
const c10 = 'yellow'

const slides = [
  { id: 'cover', color: c9, stage: Cover, props: { week: 'Vue 3, week 5: chapters 9 and 10', heading: 'The state of Vue, and Pinia' } },
  { id: 'state', spine: 'What is state?', color: c9, title: 'State is what your app remembers', stage: StateStage },

  // ---------------------------------------------------------------- Chapter 9
  { id: 'idea-owner', spine: 'Who owns it?', color: c9, stage: Statement, props: { text: 'When two components need the same data, one place has to own it.', sub: 'Chapter 9 compares the places you already know.' } },
  {
    id: 'ch9', spine: 'Chapter 9', color: c9, opener: true, title: 'Chapter 9: who holds the data?', stage: Opener,
    props: {
      tiles: [
        { icon: 'up', name: 'The parent', text: 'Props go down, events come up', to: 'three' },
        { icon: 'inject', name: 'The top of the tree', text: 'provide it once, inject it anywhere below', to: 'three' },
        { icon: 'store', name: 'Nobody in the tree', text: 'One shared place that every file can import', to: 'twice' },
      ],
    },
  },
  {
    id: 'three', spine: 'Three ways to share', color: c9, title: 'Three ways to reach the same shelf', stage: ThreeStage, steps: 3,
    code: [{ snip: 'askParent', focus: [33, 33], morph: true }, { snip: 'askApp', focus: [14, 14], morph: true }, { snip: 'askStore', focus: [14, 14], morph: true }],
    say: ['Week 3: the card asks its parent, and the parent asks App.', 'Week 4: App provides the shelf, the card injects it.', 'This week: the shelf leaves the tree. Every component asks the store.'],
  },
  {
    id: 'twice', spine: 'One shelf or two?', color: c9, title: 'Call it twice, get two shelves', stage: TwiceStage, steps: 4,
    code: [null, { snip: 'inside', focus: [4, 4] }, { snip: 'outside', focus: [3, 5] }, null],
    say: ['Two pages call useBooks(). Add a book on Discover.', 'My shelf never hears about it. Each call made its own list.', 'Move one line out of the function…', '…and both pages share one list. This is a store in its simplest form.'],
  },
  { id: 'who', spine: 'Who changed it?', color: c9, title: 'A shared ref works, until you ask who changed it', stage: WhoStage },

  // --------------------------------------------------------------- Chapter 10
  { id: 'idea-store', spine: 'What a store is', color: c10, stage: Statement, props: { text: 'A store is shared state with rules: one place to read it, named actions to change it.', sub: 'Pinia is the store Vue recommends.' } },
  {
    id: 'ch10', spine: 'Chapter 10', color: c10, opener: true, title: 'Chapter 10: Pinia, one store for everyone', stage: Opener,
    props: {
      tiles: [
        { icon: 'store', name: 'Stores', text: 'State, getters and actions in one place', to: 'known' },
        { icon: 'live', name: 'Always in sync', text: 'Every component reads the same data', to: 'follow' },
        { icon: 'survive', name: 'State that stays', text: 'It is still there when you come back', to: 'survive' },
        { icon: 'guard', name: 'Route guards', text: 'Even the router can ask the store', to: 'guard' },
      ],
    },
  },
  {
    id: 'known', spine: 'You know this already', color: c10, title: 'You already know how to write a store', stage: KnownStage, steps: 5,
    code: [{ snip: 'options', morph: true }, { snip: 'store', morph: true }, { snip: 'store', focus: [4, 8], morph: true }, { snip: 'store', focus: [10, 24], morph: true }, { snip: 'store', focus: [26, 61], morph: true }],
    say: ['This is week 2: data, computed, methods.', 'And this is a Pinia store.', 'data becomes state.', 'computed becomes getters.', 'methods become actions.'],
  },
  {
    id: 'save', spine: 'Install and save', color: c10, title: 'Install Pinia, save every change', stage: SaveStage, steps: 3,
    code: [{ snip: 'main', focus: [12, 13], term: ['npm i pinia', 'added 1 package'] }, null, { snip: 'main', focus: [17, 20] }],
    say: ['Pinia goes in first, because the router will need the store.', 'Change something, then reload. Your change is gone.', '$subscribe runs after every change. Ours saves the books.'],
  },
  {
    id: 'follow', spine: 'Follow one click', color: c10, title: 'Follow one click', stage: FollowStage, steps: 3,
    code: { snip: 'follow' },
    say: ['Mark a book as read and watch the editor.', 'The action changes the state. The getters follow.', 'Removing a book takes the same road.'],
  },
  {
    id: 'refs', spine: 'storeToRefs', color: c10, title: 'Take values out with storeToRefs', stage: RefsStage, steps: 2,
    code: [{ snip: 'refsWrong', focus: [6, 7] }, { snip: 'refsRight', focus: [7, 8] }],
    say: ['Destructure the store, and you get a copy of today’s value. Press the button.', 'storeToRefs keeps the connection. Actions still come from the store itself.'],
  },
  {
    id: 'checkbox', spine: 'Getter plus action', color: c10, title: 'A checkbox needs a getter and an action', stage: CheckboxStage, steps: 3,
    code: [{ snip: 'allRead', focus: [15, 18] }, { snip: 'allRead', focus: [16, 16] }, { snip: 'allRead', focus: [17, 17] }],
    say: ['v-model wants to read and to write. A getter can only be read.', 'get asks the getter: is every book read?', 'set calls the action, and the action changes the books.'],
  },
  {
    id: 'survive', spine: 'State that stays', color: c10, title: 'Leave the page, keep the search', stage: SurviveStage, steps: 3,
    code: [null, { snip: 'discover', focus: [5, 8] }, { snip: 'panel', focus: [11, 12] }],
    say: ['The same search on two versions of Discover.', 'Leaving a page destroys its component, and everything inside.', 'The store is not part of the page, so its results are still here.'],
  },
  {
    id: 'guard', spine: 'The route guard', color: c10, title: 'The router asks the store first', stage: GuardStage, steps: 3,
    code: { snip: 'guard', focus: [18, 18] },
    say: ['beforeEnter runs before the page opens. This book is on the shelf.', '“nope” is not on the shelf, so the guard answers /not-found.', 'A provided shelf could not do this. The router is not a component.'],
  },
  { id: 'idea-rule', spine: 'The rule of thumb', color: c10, stage: Statement, props: { text: 'Keep state close to the components that use it.', sub: 'Move it into a store when many places, or the router, need it.' } },
  { id: 'final', spine: 'The finished app', color: c10, title: 'One store behind every page', stage: FinalStage },
  {
    id: 'quiz', spine: 'Where does it live?', color: c10, title: 'Where should it live?', stage: Quiz, steps: 5,
    props: {
      questions: [
        { q: 'Is this dropdown open or closed?', options: ['a ref in the component', 'provide / inject', 'a Pinia store'], right: 0, why: 'Only one component cares. Keep state as close to its user as you can.' },
        { q: 'A card shows one book. Its parent already has it.', options: ['a Pinia store', 'a prop', 'a shared ref'], right: 1, why: 'One step down the tree is exactly what props are for.' },
        { q: 'The shelf: three pages show it, and a route guard checks it.', options: ['props and events', 'provide / inject', 'a Pinia store'], right: 2, why: 'Far apart, and one reader is not even a component. That is a store.' },
        { q: 'const { stats } = useShelfStore()  and the count never updates. Why?', options: ['Pinia is not installed', 'storeToRefs is missing', 'stats should be an action'], right: 1, why: 'Plain destructuring copies the value once. storeToRefs(shelf) keeps it live.' },
        { q: 'In a getter written as (state) => …, how do you read the books?', options: ['this.books', 'state.books', 'books.value'], right: 1, why: 'Arrow functions have no this of their own. Use the state argument.' },
      ],
    },
  },
  { id: 'end', spine: 'Five weeks, one app', color: c10, title: 'Five weeks, one app', stage: EndStage },
]

export default { title: 'Week 5: The state of Vue, and Pinia', slides: slides.map((s) => ({ ...s, stage: markRaw(s.stage) })) }
