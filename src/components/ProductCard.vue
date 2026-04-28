<template>
  <article class="product-card product-card--interactive" @click="emit('openDetail', product.id)">
    <div class="product-card-media" role="button" tabindex="0" :aria-label="`Abrir detalle de ${product.name}`">
      <img :src="selectedImage" :alt="product.name" loading="lazy" />
      <button
        type="button"
        :class="isFavorite ? 'favorite-btn favorite-btn--active' : 'favorite-btn'"
        :aria-pressed="isFavorite"
        :aria-label="isFavorite ? 'Quitar de favoritos' : 'Agregar a favoritos'"
        @click.stop="shop.toggleFavorite(product.id)"
      >
        {{ isFavorite ? "♥" : "♡" }}
      </button>
    </div>
    <div class="product-content">
      <h3 class="product-title-link">{{ product.name }}</h3>
      <p v-if="product.category" class="product-category">{{ product.category }}</p>
      <p class="price">${{ Number(product.price).toFixed(2) }}</p>
      <p>{{ product.description }}</p>
      <div v-if="colorOptions.length" class="color-block" @click.stop>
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
      <button type="button" @click.stop="shop.addToCart(product, selectedColor)">Agregar al carrito</button>
    </div>
  </article>
</template>

<script setup>
import { computed, ref, watch } from "vue";
import { useShopStore } from "../stores/shop";

const props = defineProps({
  product: { type: Object, required: true },
});

const emit = defineEmits(["openDetail"]);

const shop = useShopStore();
const isFavorite = computed(() => shop.isFavorite(props.product.id));
const colorOptions = computed(() =>
  Array.isArray(props.product.colors) && props.product.colors.length
    ? props.product.colors
    : [{ name: "Base", image: props.product.image }]
);
const selectedColor = ref(colorOptions.value[0]?.name || "Base");
watch(
  colorOptions,
  (next) => {
    if (!next.some((c) => c.name === selectedColor.value)) {
      selectedColor.value = next[0]?.name || "Base";
    }
  },
  { immediate: true }
);
const selectedImage = computed(() => {
  const color = colorOptions.value.find((c) => c.name === selectedColor.value);
  return color?.image || props.product.image;
});
const currentHex = computed(() => {
  const color = colorOptions.value.find((c) => c.name === selectedColor.value);
  if (color?.hex) return color.hex;
  const key = String(selectedColor.value).toLowerCase();
  if (key.includes("blanco")) return "#ffffff";
  if (key.includes("rosa")) return "#E85AA6";
  if (key.includes("lavanda") || key.includes("lila")) return "#9B6FE0";
  if (key.includes("azul") || key.includes("celeste")) return "#4F87FF";
  if (key.includes("verde") || key.includes("menta")) return "#37C391";
  if (key.includes("crema") || key.includes("marfil") || key.includes("perla") || key.includes("champ"))
    return "#E7D8B7";
  return "#c890df";
});
</script>
