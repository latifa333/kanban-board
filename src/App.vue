<template>
  <div class="min-h-screen bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-slate-900 via-slate-950 to-black text-slate-200">
    <header class="sticky top-0 z-40 backdrop-blur-xl bg-slate-950/60 border-b border-slate-800/60 shadow-2xl">
      <div class="max-w-7xl mx-auto px-6 py-6">
        <div class="flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div>
            <h1 class="text-3xl font-black tracking-tighter bg-gradient-to-r from-indigo-400 via-violet-400 to-fuchsia-400 bg-clip-text text-transparent drop-shadow-sm">
              TaskFlow
            </h1>
            <div class="flex items-center gap-2 mt-1">
              <span class="w-1.5 h-1.5 rounded-full bg-indigo-500 animate-pulse"></span>
              <p class="text-slate-500 font-bold text-[10px] uppercase tracking-[0.2em]">Management Console</p>
            </div>
          </div>

          <div class="flex items-center gap-3">
            <div class="hidden sm:flex items-center gap-4 mr-4 border-r border-slate-800 pr-6">
              <div class="text-center">
                <p class="text-[10px] text-slate-500 uppercase font-bold tracking-wider">To Do</p>
                <p class="text-sm font-bold text-rose-400">{{ todoTasks.length }}</p>
              </div>
              <div class="text-center">
                <p class="text-[10px] text-slate-500 uppercase font-bold tracking-wider">Active</p>
                <p class="text-sm font-bold text-amber-400">{{ inProgressTasks.length }}</p>
              </div>
              <div class="text-center">
                <p class="text-[10px] text-slate-500 uppercase font-bold tracking-wider">Done</p>
                <p class="text-sm font-bold text-emerald-400">{{ doneTasks.length }}</p>
              </div>
            </div>

            <div class="relative flex items-center gap-3 bg-slate-800/40 px-4 py-2 rounded-2xl border border-slate-700/50">
               <span class="text-xs font-black text-slate-300 uppercase tracking-widest">Progress</span>
               <span class="text-lg font-black bg-gradient-to-r from-indigo-400 to-fuchsia-400 bg-clip-text text-transparent">
                 {{ progressPercentage }}%
               </span>
            </div>
          </div>
        </div>
      </div>
      
      <div class="absolute bottom-0 left-0 w-full h-[2px] bg-slate-800">
        <div 
          class="h-full bg-gradient-to-r from-indigo-500 via-fuchsia-500 to-emerald-500 transition-all duration-1000 ease-in-out shadow-[0_0_15px_rgba(99,102,241,0.5)]"
          :style="{ width: `${progressPercentage}%` }"
        ></div>
      </div>
    </header>

    <main class="max-w-7xl mx-auto px-6 py-10">
      <div class="grid grid-cols-1 md:grid-cols-3 gap-8 items-start">
        <Column
          column-id="todo"
          title="To Do"
          :tasks="todoTasks"
          color="rose"
          @add-task="handleAddTask"
          @edit-task="openEditModal"
          @delete-task="handleDeleteTask"
          @move-task="handleMoveTask"
        />
        <Column
          column-id="inprogress"
          title="In Progress"
          :tasks="inProgressTasks"
          color="amber"
          @add-task="handleAddTask"
          @edit-task="openEditModal"
          @delete-task="handleDeleteTask"
          @move-task="handleMoveTask"
        />
        <Column
          column-id="done"
          title="Done"
          :tasks="doneTasks"
          color="emerald"
          @add-task="handleAddTask"
          @edit-task="openEditModal"
          @delete-task="handleDeleteTask"
          @move-task="handleMoveTask"
        />
      </div>
    </main>

    <TaskModal
      v-if="modalOpen"
      :column="selectedColumn"
      :task="editingTask"
      @close="closeModal"
      @save="handleSaveTask"
    />
  </div>
</template>
<script setup lang="ts">
import { computed, onMounted, ref } from 'vue';
import { useStore } from 'vuex';
import type { Task, ColumnType } from './types/task';
import Column from './components/Column.vue';
import TaskModal from './components/TaskModal.vue';

const store = useStore();

const modalOpen = ref(false);
const selectedColumn = ref<ColumnType>('todo');
const editingTask = ref<Task | null>(null);

const todoTasks = computed(() => store.getters.getTasksByColumn('todo'));
const inProgressTasks = computed(() => store.getters.getTasksByColumn('inprogress'));
const doneTasks = computed(() => store.getters.getTasksByColumn('done'));

const progressPercentage = computed(() => {
  const total = todoTasks.value.length + inProgressTasks.value.length + doneTasks.value.length;
  if (total === 0) return 0;
  return Math.round((doneTasks.value.length / total) * 100);
});

const handleAddTask = (taskData: any) => {
  store.dispatch('addTask', taskData);
};

const openEditModal = (task: Task) => {
  selectedColumn.value = task.column;
  editingTask.value = task;
  modalOpen.value = true;
};

const closeModal = () => {
  modalOpen.value = false;
  editingTask.value = null;
};

const handleSaveTask = (taskData: any) => {
  if (editingTask.value) {
    store.dispatch('updateTask', {
      ...editingTask.value,
      ...taskData,
    });
  }
  closeModal();
};

const handleDeleteTask = (taskId: string) => {
  if (confirm('Delete this task?')) {
    store.dispatch('deleteTask', taskId);
  }
};

const handleMoveTask = ({ taskId, newColumn }: { taskId: string; newColumn: ColumnType }) => {
  store.dispatch('moveTask', { taskId, newColumn });
};

onMounted(() => {
  store.dispatch('initialize');
});
</script>