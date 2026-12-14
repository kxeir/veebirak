import { createApp } from 'vue';
import { createMemoryHistory, createWebHashHistory, createWebHistory, createRouter } from 'vue-router';
import './style.scss';

import ToDo from './pages/todo.vue';
import Modals from './pages/modals.vue';
import Buttons from './pages/buttons.vue';
import ChuckNorris from './pages/ChuckNorris.vue';
import RickAndMorty from './pages/rickandmorty.vue';
import IpFind from './pages/ipFind.vue';
import CanvasExample from './pages/canvasExample.vue';

const routes = [
  { path: '/', component: ToDo, name: 'ToDo'},
  { path: '/modals', component: Modals, name: 'Modals'},
  { path: '/buttons', component: Buttons, name: 'Buttons'},
  { path: '/canvas', component: CanvasExample, name: 'Canvas Example'},
  { path: '/ipfind', component: IpFind, name: 'IP Find'},
  { path: '/chuck', component: ChuckNorris, name: 'Chuck Norris'},
  { path: '/rickandmorty', component: RickAndMorty, name: 'Rick And Morty'},
];

export const router = createRouter({
  history: createWebHistory(),
  routes,
});

import App from './app.vue';

const app = createApp(App);
app.use(router);
app.mount('#app');