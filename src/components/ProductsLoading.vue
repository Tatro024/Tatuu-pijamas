<template>
  <div class="products-grid products-grid--loading" aria-busy="true" aria-live="polite">
    <div v-for="i in 6" :key="i" class="product-card product-card--skeleton">
      <div class="skeleton-img" />
      <div class="product-content">
        <div class="skeleton-line skeleton-line--short" />
        <div class="skeleton-line skeleton-line--medium" />
        <div class="skeleton-line" />
      </div>
    </div>
  </div>
</template>
