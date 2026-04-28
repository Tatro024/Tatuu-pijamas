<template>
  <section class="container section">
    <h2>Tu carrito</h2>
    <div v-if="shop.catalogError" class="alert alert--error" role="alert">
      No se pudo cargar el catálogo. No podemos mostrar tu carrito hasta que vuelva la conexión.
    </div>
    <ProductsLoading v-else-if="shop.catalogLoading" />
    <template v-else>
      <EmptyState
        v-if="shop.resolvedCartLines.length === 0"
        title="Tu carrito está vacío"
        hint="Agrega productos desde el catálogo para verlos aquí."
      />
      <template v-else>
        <ul class="cart-list">
          <li v-for="item in shop.resolvedCartLines" :key="item.id" class="cart-item">
            <div class="cart-item-left">
              <img :src="item.image" :alt="item.name" class="cart-item-thumb" />
              <span class="cart-item-name">{{ item.name }}</span>
              <span class="cart-item-color">
                <span class="swatch-dot swatch-dot--sm" :style="{ background: item.colorHex || '#c890df' }" aria-hidden="true" />
                {{ item.color }}
              </span>
              <div class="qty-controls" aria-label="Cantidad">
                <button
                  type="button"
                  class="qty-btn"
                  aria-label="Reducir cantidad"
                  @click="shop.adjustQty(item.id, item.color, -1)"
                >
                  −
                </button>
                <span class="qty-value">{{ item.quantity }}</span>
                <button
                  type="button"
                  class="qty-btn"
                  aria-label="Aumentar cantidad"
                  @click="shop.adjustQty(item.id, item.color, 1)"
                >
                  +
                </button>
              </div>
              <button type="button" class="remove-btn" @click="shop.removeLine(item.id, item.color)">
                Eliminar línea
              </button>
            </div>
            <span class="cart-line-total">${{ (item.price * item.quantity).toFixed(2) }}</span>
          </li>
        </ul>
        <p class="cart-total">Total: ${{ shop.orderTotal.toFixed(2) }}</p>
      </template>
    </template>
  </section>
</template>

<script setup>
import EmptyState from "../components/EmptyState.vue";
import ProductsLoading from "../components/ProductsLoading.vue";
import { useShopStore } from "../stores/shop";

const shop = useShopStore();
</script>
