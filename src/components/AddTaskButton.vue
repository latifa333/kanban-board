<template>
  <button
    @click="openModal"
    class="group relative w-8 h-8 rounded-xl bg-indigo-500/10 hover:bg-indigo-500 border border-indigo-500/20 hover:border-indigo-400 flex items-center justify-center transition-all duration-300 shadow-sm hover:shadow-indigo-500/40 active:scale-90"
    title="Add new task"
  >
    <svg 
      xmlns="http://www.w3.org/2000/svg" 
      class="h-5 w-5 text-indigo-400 group-hover:text-white transition-colors duration-300" 
      fill="none" 
      viewBox="0 0 24 24" 
      stroke="currentColor"
    >
      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2.5" d="M12 6v6m0 0v6m0-6h6m-6 0H6" />
    </svg>

    <span class="absolute inset-0 rounded-xl bg-indigo-400 opacity-0 group-hover:animate-ping pointer-events-none"></span>
  </button>

  <TaskModal
    v-if="modalOpen"
    :column="column"
    :task="null"
    @close="closeModal"
    @save="onSave"
  />
</template>

<script setup lang="ts">
import { ref } from 'vue';
import type { ColumnType } from '../types/task';
import TaskModal from './TaskModal.vue';

const props = defineProps<{
  column: ColumnType;
}>();

const emit = defineEmits(['add']);

const modalOpen = ref(false);

const openModal = () => {
  modalOpen.value = true;
};

const closeModal = () => {
  modalOpen.value = false;
};

const onSave = (taskData: any) => {
  emit('add', taskData);
  closeModal();
};
</script>