<template>
  <div class="bg-slate-900/40 backdrop-blur-md rounded-2xl border border-slate-700/50 flex flex-col h-full shadow-xl">
    <div class="p-5 flex items-center justify-between bg-gradient-to-r from-slate-800/40 to-transparent rounded-t-2xl">
      <div class="flex items-center gap-3">
        <div :class="['w-3 h-3 rounded-full ring-4 ring-opacity-20 shadow-lg', colorClass, `ring-${colorClass.split('-')[1]}-500`]"></div>
        <div class="flex flex-col">
          <h3 class="text-slate-100 font-bold tracking-tight leading-none">{{ title }}</h3>
          <span class="text-slate-500 text-[10px] uppercase font-bold tracking-widest mt-1">{{ tasks.length }} Tasks</span>
        </div>
      </div>
      <AddTaskButton 
        :column="columnId" 
        @add="onAddTask" 
        class="hover:bg-slate-700/50 transition-colors rounded-lg p-1"
      />
    </div>

    <div
      class="flex-1 p-4 min-h-[450px] transition-all duration-300 ease-in-out"
      :class="dragOver ? 'bg-indigo-500/10 border-2 border-dashed border-indigo-500/30 m-2 rounded-xl' : 'border-2 border-transparent'"
      @dragover.prevent="onDragOver"
      @dragleave.prevent="dragOver = false"
      @drop.prevent="onDrop"
    >
      <div v-if="tasks.length === 0" class="flex flex-col items-center justify-center h-32 text-slate-500 italic text-sm">
        <svg xmlns="http://www.w3.org/2000/svg" class="h-8 w-8 mb-2 opacity-20" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" />
        </svg>
        <span>No tasks yet</span>
      </div>

      <div class="space-y-3">
        <TaskCard
          v-for="task in tasks"
          :key="task.id"
          :task="task"
          @edit="onEditTask"
          @delete="onDeleteTask"
          class="transition-transform hover:scale-[1.02] active:scale-[0.98]"
        />
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, computed } from 'vue';
import type { Task, ColumnType } from '../types/task';
import TaskCard from './TaskCard.vue';
import AddTaskButton from './AddTaskButton.vue';

const props = defineProps<{
  columnId: ColumnType;
  title: string;
  tasks: Task[];
  color: string;
}>();

const emit = defineEmits(['add-task', 'edit-task', 'delete-task', 'move-task']);

const dragOver = ref(false);

const colorClass = computed(() => {
  switch (props.color) {
    case 'rose': return 'bg-rose-500';
    case 'amber': return 'bg-amber-500';
    case 'emerald': return 'bg-emerald-500';
    default: return 'bg-neutral-500';
  }
});

const onDragOver = () => {
  dragOver.value = true;
};

const onDrop = (event: DragEvent) => {
  dragOver.value = false;
  const taskId = event.dataTransfer?.getData('taskId');
  if (taskId) {
    emit('move-task', { taskId, newColumn: props.columnId });
  }
};

const onAddTask = (taskData: any) => {
  emit('add-task', { ...taskData, column: props.columnId });
};

const onEditTask = (task: Task) => {
  emit('edit-task', task);
};

const onDeleteTask = (taskId: string) => {
  emit('delete-task', taskId);
};
</script>