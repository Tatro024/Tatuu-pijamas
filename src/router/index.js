import { createRouter, createWebHistory } from "vue-router";
import CartPage from "../pages/CartPage.vue";
import FavoritesPage from "../pages/FavoritesPage.vue";
import HomePage from "../pages/HomePage.vue";
import ProductDetailPage from "../pages/ProductDetailPage.vue";
import ProductsPage from "../pages/ProductsPage.vue";

const router = createRouter({
  history: createWebHistory(),
  routes: [
    { path: "/", name: "home", component: HomePage },
    { path: "/products", name: "products", component: ProductsPage },
    { path: "/products/:id", name: "product-detail", component: ProductDetailPage },
    { path: "/favorites", name: "favorites", component: FavoritesPage },
    { path: "/cart", name: "cart", component: CartPage },
    { path: "/:pathMatch(.*)*", redirect: "/" },
  ],
});

export default router;
