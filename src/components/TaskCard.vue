<template>
  <div
    class="relative bg-slate-800/60 backdrop-blur-sm rounded-xl p-4 mb-3 cursor-grab active:cursor-grabbing border border-slate-700/50 hover:border-indigo-500/50 hover:bg-slate-800/80 shadow-sm hover:shadow-lg hover:shadow-indigo-500/10 transition-all duration-200 group"
    draggable="true"
    @dragstart="onDragStart"
    @dragend="onDragEnd"
  >
    <div class="flex items-start justify-between gap-3">
      <h4 class="text-slate-100 font-semibold text-[14px] leading-tight tracking-wide group-hover:text-white transition-colors">
        {{ task.title }}
      </h4>
      
      <div class="flex items-center gap-2 opacity-0 group-hover:opacity-100 transition-opacity duration-200">
        <button
          @click.stop="emit('edit', task)"
          class="p-1 rounded-md text-slate-400 hover:text-indigo-400 hover:bg-indigo-500/10 transition-all"
          title="Edit Task"
        >
          <svg xmlns="http://www.w3.org/2000/svg" class="h-3.5 w-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15.232 5.232l3.536 3.536m-2.036-5.036a2.5 2.5 0 113.536 3.536L6.5 21.036H3v-3.572L16.732 3.732z" />
          </svg>
        </button>
        <button
          @click.stop="emit('delete', task.id)"
          class="p-1 rounded-md text-slate-400 hover:text-rose-400 hover:bg-rose-500/10 transition-all"
          title="Delete Task"
        >
          <svg xmlns="http://www.w3.org/2000/svg" class="h-3.5 w-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12" />
          </svg>
        </button>
      </div>
    </div>

    <p v-if="task.description" class="text-slate-400 text-xs mt-2 line-clamp-2 leading-relaxed">
      {{ task.description }}
    </p>

    <div v-if="task.dueDate" class="flex items-center justify-between mt-4 pt-3 border-t border-slate-700/30">
      <div :class="['flex items-center gap-1.5 px-2 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-wider', 
        isOverdue ? 'bg-rose-500/10 text-rose-400' : 'bg-slate-700/40 text-slate-400']">
        <span>{{ isOverdue ? '⚠️ Overdue' : '📅 Due' }}</span>
        <span>{{ formatDate(task.dueDate) }}</span>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import type { Task } from '../types/task';

const props = defineProps<{
  task: Task;
}>();

const emit = defineEmits(['edit', 'delete']);

const isOverdue = computed(() => {
  if (!props.task.dueDate) return false;
  return new Date(props.task.dueDate) < new Date() && props.task.column !== 'done';
});

const formatDate = (date: string) => {
  return new Date(date).toLocaleDateString();
};

const onDragStart = (event: DragEvent) => {
  event.dataTransfer?.setData('taskId', props.task.id);
  event.dataTransfer!.effectAllowed = 'move';
};

const onDragEnd = () => {};
</script>

<script lang="ts">
import { computed } from 'vue';
</script>