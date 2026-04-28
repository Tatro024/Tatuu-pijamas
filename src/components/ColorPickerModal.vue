<template>
  <Teleport to="body">
    <div v-if="open" class="modal-overlay" @click.self="emitClose" role="dialog" aria-modal="true">
      <div class="modal">
        <div class="modal-header">
          <h3 class="modal-title">{{ title }}</h3>
          <button type="button" class="modal-close" @click="emitClose" aria-label="Cerrar">
            ×
          </button>
        </div>

        <div class="modal-body">
          <div class="swatch-grid" role="listbox" :aria-label="title">
            <button
              v-for="opt in options"
              :key="opt.name"
              type="button"
              class="swatch-item"
              :class="opt.name === modelValue ? 'swatch-item swatch-item--active' : 'swatch-item'"
              @click="select(opt.name)"
              role="option"
              :aria-selected="opt.name === modelValue"
            >
              <span
                class="swatch-dot"
                :style="{ background: opt.hex || fallbackColor(opt.name) }"
                aria-hidden="true"
              />
              <span class="swatch-label">{{ opt.name }}</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  </Teleport>
</template>

<script setup>
import { onBeforeUnmount, onMounted } from "vue";

const props = defineProps({
  open: { type: Boolean, default: false },
  title: { type: String, default: "Selecciona un color" },
  options: { type: Array, required: true },
  modelValue: { type: String, default: "" },
});

const emit = defineEmits(["update:modelValue", "close"]);

function emitClose() {
  emit("close");
}

function select(name) {
  emit("update:modelValue", name);
  emitClose();
}

function fallbackColor(name) {
  const key = String(name).toLowerCase();
  if (key.includes("rosa")) return "#e85aa6";
  if (key.includes("lavanda") || key.includes("lila")) return "#9b6fe0";
  if (key.includes("azul") || key.includes("celeste")) return "#4f87ff";
  if (key.includes("verde") || key.includes("menta")) return "#37c391";
  if (key.includes("crema") || key.includes("marfil") || key.includes("perla") || key.includes("champ")) return "#e7d8b7";
  if (key.includes("blanco")) return "#ffffff";
  if (key.includes("multicolor")) return "linear-gradient(90deg,#ff4d4d,#ffbd2e,#37c391,#4f87ff,#9b6fe0)";
  return "#c890df";
}

function onKeyDown(e) {
  if (e.key === "Escape") emitClose();
}

onMounted(() => window.addEventListener("keydown", onKeyDown));
onBeforeUnmount(() => window.removeEventListener("keydown", onKeyDown));
</script>
