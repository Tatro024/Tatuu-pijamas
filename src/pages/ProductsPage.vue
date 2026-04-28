<template>
  <section class="container section">
    <h2>Productos destacados</h2>
    <div v-if="shop.catalogError" class="alert alert--error" role="alert">
      No se pudo cargar el catálogo. Comprueba tu conexión e intenta de nuevo más tarde.
    </div>
    <template v-else>
      <ProductToolbar />
      <ProductsLoading v-if="shop.catalogLoading" />
      <EmptyState
        v-else-if="shop.filteredProducts.length === 0"
        title="No hay productos que coincidan"
        hint="Prueba otra búsqueda, cambia la categoría o restablece los filtros."
      />
      <div v-else class="products-grid">
        <ProductCard
          v-for="product in shop.filteredProducts"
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
import ProductToolbar from "../components/ProductToolbar.vue";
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
