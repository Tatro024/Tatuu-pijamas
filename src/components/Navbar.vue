<template>
  <header class="navbar">
    <div class="container navbar-content">
      <RouterLink to="/" class="brand" aria-label="TaTuu pijamas">
        <img src="/main-logo.png" alt="TaTuu pijamas" class="brand-logo" />
      </RouterLink>
      <nav class="nav-links">
        <RouterLink to="/">Inicio</RouterLink>
        <RouterLink to="/products">Productos</RouterLink>
        <RouterLink to="/favorites">
          Favoritos{{ favCount > 0 ? ` (${favCount})` : "" }}
        </RouterLink>
        <RouterLink to="/cart">Carrito ({{ shop.cartCount }})</RouterLink>
      </nav>
    </div>
  </header>
</template>

<script setup>
import { computed } from "vue";
import { RouterLink } from "vue-router";
import { useShopStore } from "../stores/shop";

const shop = useShopStore();
const favCount = computed(() => shop.favoriteIds.length);
</script>
