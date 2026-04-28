<template>
  <section class="container section">
    <h2>Favoritos</h2>
    <p class="section-lead">Tus favoritos se guardan en este navegador.</p>
    <div v-if="shop.catalogError" class="alert alert--error" role="alert">
      No se pudo cargar el catálogo. No podemos mostrar tus favoritos hasta que vuelva la
      conexión.
    </div>
    <template v-else>
      <ProductsLoading v-if="shop.catalogLoading" />
      <EmptyState
        v-else-if="shop.favoriteProducts.length === 0"
        title="Aún no tienes favoritos"
        hint="Explora productos y pulsa el corazón para guardarlos aquí."
      />
      <div v-else class="products-grid">
        <ProductCard
          v-for="product in shop.favoriteProducts"
          :key="product.id"
          :product="product"
          @openDetail="openDetail"
        />
      </div>
    </template>
  </section>

  <ProductDetailModal
    :open="detailOpen"
    :productId="detailProductId"
    @close="detailOpen = false"
  />
</template>

<script setup>
import { ref } from "vue";
import EmptyState from "../components/EmptyState.vue";
import ProductCard from "../components/ProductCard.vue";
import ProductsLoading from "../components/ProductsLoading.vue";
import ProductDetailModal from "../components/ProductDetailModal.vue";
import { useShopStore } from "../stores/shop";

const shop = useShopStore();

const detailOpen = ref(false);
const detailProductId = ref(0);
function openDetail(id) {
  detailProductId.value = Number(id);
  detailOpen.value = true;
}
</script>
