<template>
  <div class="product-toolbar">
    <label class="toolbar-field toolbar-search">
      <span class="toolbar-label">Buscar</span>
      <input
        type="search"
        class="toolbar-input"
        placeholder="Nombre o descripción…"
        :value="shop.preferences.searchQuery"
        autocomplete="off"
        aria-label="Buscar productos"
        @input="onSearch"
      />
    </label>

    <label class="toolbar-field">
      <span class="toolbar-label">Categoría</span>
      <select
        class="toolbar-select"
        :value="shop.preferences.category"
        aria-label="Filtrar por categoría"
        @change="onCategory"
      >
        <option value="all">Todas</option>
        <option v-for="category in shop.categories" :key="category" :value="category">
          {{ category }}
        </option>
      </select>
    </label>

    <label class="toolbar-field">
      <span class="toolbar-label">Ordenar por</span>
      <select
        class="toolbar-select"
        :value="`${shop.preferences.sortBy}-${shop.preferences.sortDir}`"
        aria-label="Ordenar productos"
        @change="onSort"
      >
        <option value="name-asc">Nombre (A → Z)</option>
        <option value="name-desc">Nombre (Z → A)</option>
        <option value="price-asc">Precio (menor a mayor)</option>
        <option value="price-desc">Precio (mayor a menor)</option>
      </select>
    </label>

    <button type="button" class="toolbar-reset" @click="shop.resetPreferences()">
      Restablecer filtros
    </button>
  </div>
</template>

<script setup>
import { useShopStore } from "../stores/shop";

const shop = useShopStore();

function onSearch(event) {
  shop.patchPreferences({ searchQuery: event.target.value });
}

function onCategory(event) {
  shop.patchPreferences({ category: event.target.value });
}

function onSort(event) {
  const [sortBy, sortDir] = String(event.target.value).split("-");
  shop.patchPreferences({
    sortBy: sortBy === "price" ? "price" : "name",
    sortDir: sortDir === "desc" ? "desc" : "asc",
  });
}
</script>
