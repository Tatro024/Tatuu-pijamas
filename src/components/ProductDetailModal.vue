<template>
  <Teleport to="body">
    <div
      v-if="open"
      class="modal-overlay"
      @click.self="emit('close')"
      role="dialog"
      aria-modal="true"
    >
      <div class="modal modal--wide">
        <div class="modal-header">
          <h3 class="modal-title">{{ product?.name || "Detalle" }}</h3>
          <button type="button" class="modal-close" @click="emit('close')" aria-label="Cerrar">
            ×
          </button>
        </div>

        <div class="modal-body" v-if="shop.catalogError">
          <div class="alert alert--error" role="alert">No se pudo cargar el catálogo.</div>
        </div>
        <div class="modal-body" v-else-if="shop.catalogLoading">
          <div class="detail-loading">Cargando detalle...</div>
        </div>
        <div class="modal-body" v-else-if="!product">
          <div class="alert alert--error" role="alert">Producto no encontrado.</div>
        </div>
        <div class="modal-body" v-else>
          <article class="product-detail">
            <img :src="selectedImage" :alt="product.name" class="product-detail-image" />
            <div class="product-detail-info">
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
        </div>
      </div>
    </div>
  </Teleport>
</template>

<script setup>
import { computed, ref, watch } from "vue";
import { useShopStore } from "../stores/shop";

const props = defineProps({
  open: { type: Boolean, default: false },
  productId: { type: Number, default: 0 },
});

const emit = defineEmits(["close"]);

const shop = useShopStore();

const product = computed(() => shop.catalog?.find((p) => p.id === props.productId) || null);

const colorOptions = computed(() =>
  product.value?.colors?.length
    ? product.value.colors
    : product.value
      ? [{ name: "Base", hex: "#c890df", image: product.value.image }]
      : []
);

const selectedColor = ref("Base");
watch(
  colorOptions,
  (next) => {
    if (!next.length) return;
    if (!next.some((c) => c.name === selectedColor.value)) {
      selectedColor.value = next[0].name;
    }
  },
  { immediate: true }
);

const currentHex = computed(() => {
  const selected = colorOptions.value.find((c) => c.name === selectedColor.value);
  if (selected?.hex) return selected.hex;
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

const selectedImage = computed(() => {
  const selected = colorOptions.value.find((c) => c.name === selectedColor.value);
  return selected?.image || product.value?.image || "";
});
</script>
