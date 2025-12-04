<script setup lang="ts">
import { ref } from 'vue'

export interface TreeNode {
  id: number | string
  label: string
  children?: TreeNode[]
}

const props = defineProps<{
  nodes: TreeNode[]
  selectedId?: number | null
}>()

const emit = defineEmits<{
  (e: 'select', id: number | null): void
}>()

const expanded = ref<Record<string, boolean>>({})

const toggleExpand = (id: string | number) => {
  expanded.value[id] = !expanded.value[id]
}

const isSelected = (id: number | string) => props.selectedId === id

const handleClick = (id: number | string) => {
  if (props.selectedId === id) {
    emit('select', null)
  } else {
    emit('select', Number(id))
  }
}
</script>

<template>
  <div class="card bg-base-100 shadow border h-full">
    <div class="card-body p-3 sm:p-4">
      <h2 class="card-title text-sm sm:text-base mb-3 font-semibold">
        📂 Tree Unit Kerja
      </h2>

      <ul class="text-sm space-y-1">
        <li
          v-for="node in nodes"
          :key="node.id"
          class="transition-all"
        >
          <div class="flex items-center gap-1 group">
            <button
              v-if="node.children && node.children.length"
              @click="toggleExpand(node.id)"
              class="transition text-slate-500 hover:text-primary"
            >
              <span v-if="expanded[node.id]">▼</span>
              <span v-else>▶</span>
            </button>

            <button
              type="button"
              class="btn btn-xs btn-ghost justify-start flex-1 text-left transition-all rounded-lg"
              :class="{
                'bg-primary text-primary-content shadow-sm': isSelected(node.id)
              }"
              @click="handleClick(node.id)"
            >
              <span
                class="w-2 h-2 rounded-full mr-2"
                :class="isSelected(node.id) ? 'bg-primary-content' : 'bg-slate-500/60'"
              />
              {{ node.label }}
            </button>
          </div>

          <transition name="slide-down">
            <ul
              v-if="expanded[node.id] && node.children && node.children.length"
              class="ml-5 pl-3 border-l border-slate-300/50 mt-1 space-y-1"
            >
              <li
                v-for="child in node.children"
                :key="child.id"
                class="group"
              >
                <button
                  type="button"
                  class="btn btn-xs btn-ghost justify-start w-full text-left transition-all rounded-lg"
                  :class="{
                    'bg-primary text-primary-content shadow-sm':
                      isSelected(child.id)
                  }"
                  @click="handleClick(child.id)"
                >
                  <span
                    class="w-2 h-2 rounded-full mr-2"
                    :class="isSelected(child.id)
                      ? 'bg-primary-content'
                      : 'bg-slate-500/60'"
                  />
                  {{ child.label }}
                </button>
              </li>
            </ul>
          </transition>
        </li>
      </ul>
    </div>
  </div>
</template>

<style scoped>
.slide-down-enter-active,
.slide-down-leave-active {
  transition: all 0.25s ease;
}
.slide-down-enter-from,
.slide-down-leave-to {
  opacity: 0;
  transform: translateY(-4px);
}
</style>
