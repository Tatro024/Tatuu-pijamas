<template>
  <section class="container section">
    <div v-if="shop.catalogError" class="alert alert--error" role="alert">
      No se pudo cargar el catálogo.
    </div>
    <div v-else-if="shop.catalogLoading" class="detail-loading">Cargando detalle...</div>
    <div v-else-if="!product" class="alert alert--error" role="alert">
      Producto no encontrado.
    </div>
    <article v-else class="product-detail">
      <img :src="selectedImage" :alt="product.name" class="product-detail-image" />
      <div class="product-detail-info">
        <h2>{{ product.name }}</h2>
        <p class="price">${{ Number(product.price).toFixed(2) }}</p>
        <p>{{ product.description }}</p>

        <div class="color-block">
          <p class="color-title">
            Color:
            <span class="color-title-value" :style="{ color: currentHex }">
              {{ selectedColor }}
            </span>
          </p>
          <div class="swatch-row" aria-label="Seleccionar color">
            <button
              v-for="opt in colorOptions"
              :key="opt.name"
              type="button"
              class="swatch-btn"
              :class="opt.name === selectedColor ? 'swatch-btn swatch-btn--active' : 'swatch-btn'"
              :style="{ '--swatch': opt.hex || '#c890df' }"
              @click="selectedColor = opt.name"
              :aria-label="`Color ${opt.name}`"
            />
          </div>
        </div>

        <button type="button" @click="shop.addToCart(product, selectedColor)">
          Agregar al carrito
        </button>
      </div>
    </article>
  </section>
</template>

<script setup>
import { computed, ref, watch } from "vue";
import { useRoute } from "vue-router";
import { useShopStore } from "../stores/shop";

const route = useRoute();
const shop = useShopStore();

const product = computed(() => {
  const id = Number(route.params.id);
  return shop.catalog?.find((p) => p.id === id) || null;
});

const colorOptions = computed(() =>
  product.value?.colors?.length
    ? product.value.colors
    : product.value
      ? [{ name: "Base", image: product.value.image }]
      : []
);

const selectedColor = ref("");
watch(
  colorOptions,
  (next) => {
    if (!next.some((c) => c.name === selectedColor.value)) {
      selectedColor.value = next[0]?.name || "";
    }
  },
  { immediate: true }
);

const selectedImage = computed(() => {
  const selected = colorOptions.value.find((c) => c.name === selectedColor.value);
  return selected?.image || product.value?.image || "";
});

const currentHex = computed(() => {
  const selected = colorOptions.value.find((c) => c.name === selectedColor.value);
  return selected?.hex || "#c890df";
});
</script>
