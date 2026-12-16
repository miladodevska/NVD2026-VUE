import { markRaw } from 'vue'
import Cover from '../engine/Cover.vue'
import Opener from '../engine/Opener.vue'
import Quiz from '../engine/Quiz.vue'
import Statement from '../engine/Statement.vue'
import TodayStage from './stages/TodayStage.vue'
import DrillStage from './stages/DrillStage.vue'
import InjectStage from './stages/InjectStage.vue'
import PluginStage from './stages/PluginStage.vue'
import OrderStage from './stages/OrderStage.vue'
import GlobalStage from './stages/GlobalStage.vue'
import MappingStage from './stages/MappingStage.vue'
import DynamicStage from './stages/DynamicStage.vue'
import MixinStage from './stages/MixinStage.vue'
import SpaStage from './stages/SpaStage.vue'
import RoutesStage from './stages/RoutesStage.vue'
import LayoutStage from './stages/LayoutStage.vue'
import ParamsStage from './stages/ParamsStage.vue'
import NestedStage from './stages/NestedStage.vue'
import LazyStage from './stages/LazyStage.vue'
import PushStage from './stages/PushStage.vue'
import XrayStage from './stages/XrayStage.vue'
import EndStage from './stages/EndStage.vue'

const c6 = 'green'
const c7 = 'blue'

const slides = [
  {
    id: 'cover', color: c6, stage: Cover,
    props: { week: 'Vue 3, week 4: chapters 6 and 7', heading: 'Global composition and routing' },
  },
  { id: 'today', spine: 'What we build today', color: c6, title: 'By the end of today, BookNook does this', stage: TodayStage },

  // ---------------------------------------------------------------- Chapter 6
  {
    id: 'ch6', spine: 'Chapter 6', color: c6, opener: true, title: 'Chapter 6: share it once, use it anywhere', stage: Opener,
    props: {
      tiles: [
        { icon: 'inject', name: 'provide / inject', text: 'Hand data straight to any component below', to: 'inject' },
        { icon: 'plugin', name: 'Plugins', text: 'Set up the whole app in one line', to: 'plugin' },
        { icon: 'global', name: 'Global components', text: 'Register once, never import again', to: 'global' },
        { icon: 'dynamic', name: '<component :is>', code: true, text: 'Swap the component, keep the spot', to: 'dynamic' },
      ],
    },
  },
  {
    id: 'drilling', spine: 'Prop drilling', color: c6, title: 'One click, and the whole family has to pass it on', stage: DrillStage, steps: 2,
    code: [null, { snip: 'drill', focus: [17, 18] }],
    say: ['Last week a card could not reach the shelf. Press Remove and follow the message.', 'BookList does nothing with it. It only passes it on.'],
  },
  { id: 'idea-direct', spine: 'Straight to it', color: c6, stage: Statement, props: { text: 'Data should go straight to the component that needs it.', sub: 'provide and inject skip everyone in between.' } },
  {
    id: 'inject', spine: 'provide / inject', color: c6, title: 'provide and inject skip the middle', stage: InjectStage, steps: 3,
    code: [{ snip: 'provide', focus: [9, 9] }, { snip: 'inject', focus: [14, 14] }, { snip: 'inject', focus: [35, 35] }],
    say: ['App puts the shelf on offer, under the name “shelf”.', 'Any component below can ask for it by that name.', 'The card now calls the shelf itself. BookList can relax.'],
  },
  { id: 'idea-app', spine: 'For the whole app', color: c6, stage: Statement, props: { text: 'Some things every component needs: an API client, base buttons, a date format.', sub: 'A plugin sets them up once, before the app starts.' } },
  {
    id: 'plugin', spine: 'Plugins', color: c6, title: 'A plugin sets up the whole app in one line', stage: PluginStage, steps: 4,
    code: [{ snip: 'api', focus: [3, 10] }, { snip: 'api', focus: [4, 5] }, { snip: 'api', focus: [7, 7] }, null],
    say: ['A plugin is an object with an install function.', 'app.use(api) runs install. It builds one axios client.', 'provide on the app reaches every component.', 'So any component can ask for the client. Click one.'],
  },
  {
    id: 'order', spine: 'use, then mount', color: c6, title: 'Plugins go in before the app mounts', stage: OrderStage, steps: 2,
    code: [{ snip: 'main', focus: [10, 14] }, { snip: 'mainWrong', focus: [10, 14] }],
    say: ['First use, then mount. Try the search.', 'Mount first, and the page renders before the plugin arrives.'],
  },
  {
    id: 'global', spine: 'Global components', color: c6, title: 'Register once, stop importing', stage: GlobalStage, steps: 2,
    code: [null, { snip: 'ui', focus: [6, 7] }],
    say: ['Five files use BaseButton or BaseCard. Each one needs its own import.', 'app.component registers them for the whole app.'],
  },
  {
    id: 'mapping', spine: 'Their data, our shape', color: c6, title: 'Translate their data into your shape', stage: MappingStage, steps: 6,
    code: [{ snip: 'search', focus: [26, 32] }, ...[27, 28, 29, 30, 31].map((n) => ({ snip: 'search', focus: [n, n] }))],
    say: ['Open Library has its own field names. We turn each result into a BookNook book.', 'The id loses its /works/ prefix.', 'The title stays the same.', 'They send a list of authors. We take the first one.', 'The year gets a shorter name.', 'And the cover number becomes a picture.'],
  },
  {
    id: 'dynamic', spine: '<component :is>', color: c6, title: 'One tag, any component', stage: DynamicStage, steps: 3,
    code: [{ snip: 'dynamic', focus: [10, 11] }, { snip: 'dynamic', focus: [21, 21] }, null],
    say: ['Two layouts live in one object. layout holds the name of the current one.', 'The tag renders whichever component :is points to.', 'The buttons only change a word. Vue swaps the rest.'],
  },
  {
    id: 'mixins', spine: 'Why not mixins?', color: c6, title: 'You will meet mixins in older code', stage: MixinStage, steps: 3,
    code: [{ snip: 'mixin' }, { snip: 'mixin', focus: [12, 12] }, { snip: 'composable', focus: [5, 6] }],
    say: ['A mixin pours its data into your component.', 'Both mixins bring an error. The last one wins, silently.', 'With composables you see where each name comes from, and you can rename it.'],
  },
  {
    id: 'quiz6', spine: 'Which tool?', color: c6, title: 'Which tool would you pick?', stage: Quiz, steps: 4,
    props: {
      questions: [
        { q: 'Every page has a date to format. You want one function, available in all of them.', options: ['a plugin', '<component :is>', 'a prop'], right: 0, why: 'A plugin provides the function once, and every component can inject it.' },
        { q: 'A card deep in the page needs to call removeBook from App.', options: ['emit through every parent', 'provide / inject', 'a mixin'], right: 1, why: 'App provides the shelf, the card injects it. Nothing in between has to know.' },
        { q: 'A dashboard shows a chart, a table or a map in the same spot.', options: ['three pages', 'three v-if copies', '<component :is>'], right: 2, why: 'Same spot, different component. Change the value and Vue swaps it.' },
        { q: 'BaseButton is used in almost every file.', options: ['app.component', 'inject', 'import it each time'], right: 0, why: 'Register it once. Keep this for small base components that really are everywhere.' },
      ],
    },
  },

  // ---------------------------------------------------------------- Chapter 7
  {
    id: 'ch7', spine: 'Chapter 7', color: c7, opener: true, title: 'Chapter 7: the URL decides what you see', stage: Opener,
    props: {
      tiles: [
        { icon: 'routes', name: 'Routes', text: 'A list that pairs each URL with a component', to: 'routes' },
        { icon: 'view', name: '<RouterView>', code: true, text: 'The spot where the current page appears', to: 'routerview' },
        { icon: 'params', name: 'Params', text: 'One route for every book', to: 'params' },
        { icon: 'nested', name: 'Nested routes', text: 'A page inside a page', to: 'nested' },
      ],
    },
  },
  { id: 'spa', spine: 'One page, many views', color: c7, title: 'Change the page without reloading it', stage: SpaStage },
  { id: 'idea-url', spine: 'The URL decides', color: c7, stage: Statement, props: { text: 'In a single-page app, the URL picks the component.', sub: 'The browser never loads a new page. Vue Router swaps what is inside it.' } },
  {
    id: 'routes', spine: 'The route table', color: c7, title: 'Each URL has a component', stage: RoutesStage, steps: 5, split: 1240,
    code: { snip: 'routes' },
    say: 'Type a URL. The editor shows which route answers.',
  },
  {
    id: 'routerview', spine: 'RouterView', color: c7, title: 'RouterLink moves you, RouterView shows the page', stage: LayoutStage, steps: 4,
    code: [null, { snip: 'layout', focus: [14, 17] }, { snip: 'layout', focus: [25, 25] }, { snip: 'after', focus: [34, 36] }],
    say: ['This is the real app. Click around.', 'RouterLink changes the URL without a reload.', 'RouterView is the spot where the matching page renders.', 'afterEach runs after every visit. Ours renames the browser tab.'],
  },
  {
    id: 'params', spine: 'Params: /books/:id', color: c7, title: 'One route serves every book', stage: ParamsStage, steps: 3,
    code: [{ snip: 'bookRoute', focus: [13, 13] }, { snip: 'bookRoute', focus: [15, 15] }, { snip: 'bookView', focus: [5, 10] }],
    say: ['The colon makes :id a blank that any value can fill.', 'props: true hands that value to the page as a prop.', 'The page uses the id to find its book. Pick another one.'],
  },
  {
    id: 'nested', spine: 'Nested routes', color: c7, title: 'A page can have its own RouterView', stage: NestedStage, steps: 3,
    code: [{ snip: 'nestedRoute', focus: [16, 19] }, null, { snip: 'nestedView', focus: [23, 23] }],
    say: ['The book page has children: Overview and Notes.', 'Switch tabs. The outer layers stay exactly where they are.', 'Only the innermost RouterView changes. Pull the layers apart to see it.'],
  },
  {
    id: 'lazy', spine: 'Lazy loading', color: c7, title: 'Pages load when someone visits them', stage: LazyStage, steps: 3,
    code: [{ snip: 'lazy', focus: [2, 5] }, { snip: 'lazy', focus: [9, 9] }, null],
    say: ['A normal import ships with the first load.', 'An arrow function with import() waits for the first visit.', 'Go back, and nothing loads again. The browser already has it.'],
  },
  {
    id: 'push', spine: 'router.push', color: c7, title: 'Code can navigate too', stage: PushStage, steps: 2,
    code: [{ snip: 'push', focus: [13, 13] }, { snip: 'push', focus: [7, 9] }],
    say: ['After you add a book, we want to land on its page.', 'router.push does what a RouterLink does, from JavaScript.'],
  },
  { id: 'xray', spine: 'BookNook under X-ray', color: c7, title: 'Everything from today, in one app', stage: XrayStage, steps: 6 },
  {
    id: 'quiz7', spine: 'Where does it go?', color: c7, title: 'What does the router show?', stage: Quiz, steps: 4,
    props: {
      url: true,
      questions: [
        { q: '/discover', options: ['ShelfView', 'DiscoverView', 'NotFoundView'], right: 1, why: 'An exact match. The page file downloads on the first visit.' },
        { q: '/books/OL893414W/notes', options: ['BookNotes only', 'BookDetailView with BookNotes inside', 'NotFoundView'], right: 1, why: 'The parent route renders first, then its child inside the second RouterView.' },
        { q: '/book/OL893414W', options: ['BookDetailView', 'ShelfView', 'NotFoundView'], right: 2, why: 'It says book, not books. No route matches, so the catch-all takes it.' },
        { q: '/books/nope', options: ['BookDetailView, with “Book not found”', 'NotFoundView', 'an error'], right: 0, why: 'The URL fits /books/:id, so the page opens and finds no book. Next week a route guard stops this earlier.' },
      ],
    },
  },
  { id: 'end', spine: 'Your turn', color: c7, title: 'Your turn', stage: EndStage },
]

export default { title: 'Week 4: Global composition and routing', slides: slides.map((s) => ({ ...s, stage: markRaw(s.stage) })) }
