import { createPinia } from "pinia";
import { createApp } from "vue";
import App from "./App.vue";
import router from "./router";
import { useShopStore } from "./stores/shop";
import "./styles/global.css";

const app = createApp(App);
const pinia = createPinia();

app.use(pinia);
app.use(router);

const shop = useShopStore(pinia);
shop.hydratePersistedState();
shop.loadCatalog();

app.mount("#root");
