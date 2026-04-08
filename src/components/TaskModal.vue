<template>
     <Teleport to="body">
  <div v-if="true"  class="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/80 backdrop-blur-md" @click="close">
    <div 
      class="bg-slate-900 rounded-3xl w-full max-w-md p-8 border border-slate-700/50 shadow-2xl shadow-indigo-500/10" 
      @click.stop
    >
      <div class="mb-8">
        <h3 class="text-white text-2xl font-bold tracking-tight">
          {{ isEdit ? 'Update Task' : 'Create Task' }}
        </h3>
        <p class="text-slate-500 text-sm mt-1">Refine your workflow and stay on track.</p>
      </div>

      <div class="space-y-6">
        <div>
          <label class="text-slate-400 text-[10px] font-bold uppercase tracking-widest block mb-2 px-1">Title *</label>
          <input
            v-model="form.title"
            type="text"
            class="w-full px-4 py-3 bg-slate-800/50 border border-slate-700 rounded-xl text-white placeholder:text-slate-600 focus:border-indigo-500/50 focus:ring-4 focus:ring-indigo-500/10 focus:outline-none transition-all"
            placeholder="e.g. Design system audit"
          />
        </div>

        <div>
          <label class="text-slate-400 text-[10px] font-bold uppercase tracking-widest block mb-2 px-1">Description</label>
          <textarea
            v-model="form.description"
            rows="3"
            class="w-full px-4 py-3 bg-slate-800/50 border border-slate-700 rounded-xl text-white placeholder:text-slate-600 focus:border-indigo-500/50 focus:ring-4 focus:ring-indigo-500/10 focus:outline-none resize-none transition-all"
            placeholder="What are the specific goals?"
          ></textarea>
        </div>

        <div class="grid grid-cols-2 gap-4">
          <div>
            <label class="text-slate-400 text-[10px] font-bold uppercase tracking-widest block mb-2 px-1">Due Date</label>
            <input
              v-model="form.dueDate"
              type="date"
              class="w-full px-4 py-3 bg-slate-800/50 border border-slate-700 rounded-xl text-white focus:border-indigo-500/50 focus:outline-none transition-all [color-scheme:dark]"
            />
          </div>

          <div v-if="isEdit">
            <label class="text-slate-400 text-[10px] font-bold uppercase tracking-widest block mb-2 px-1">Status</label>
            <div class="relative">
              <select
                v-model="form.column"
                class="w-full px-4 py-3 bg-slate-800/50 border border-slate-700 rounded-xl text-white focus:border-indigo-500/50 focus:outline-none transition-all appearance-none cursor-pointer"
              >
                <option value="todo">To Do</option>
                <option value="inprogress">In Progress</option>
                <option value="done">Done</option>
              </select>
            </div>
          </div>
        </div>
      </div>

      <div class="flex gap-4 mt-10">
        <button
          @click="close"
          class="flex-1 px-6 py-3 bg-transparent hover:bg-slate-800 border border-slate-700 rounded-xl text-slate-300 font-medium transition-all"
        >
          Cancel
        </button>
        <button
          @click="save"
          class="flex-1 px-6 py-3 bg-gradient-to-br from-indigo-600 to-violet-700 hover:from-indigo-500 hover:to-violet-600 rounded-xl text-white font-bold shadow-lg shadow-indigo-500/20 active:scale-[0.98] transition-all"
        >
          {{ isEdit ? 'Save Changes' : 'Create Task' }}
        </button>
      </div>
    </div>
  </div>
  </Teleport>
</template>

<script setup lang="ts">
import { reactive, computed, watch } from 'vue';
import type { Task, ColumnType } from '../types/task';

const props = defineProps<{
  column: ColumnType;
  task: Task | null;
}>();

const emit = defineEmits(['close', 'save']);

const isEdit = computed(() => !!props.task);

const form = reactive({
  title: '',
  description: '',
  dueDate: '',
  column: props.column as ColumnType,
});

watch(() => props.task, (task) => {
  if (task) {
    form.title = task.title;
    form.description = task.description;
    form.dueDate = task.dueDate;
    form.column = task.column;
  }
}, { immediate: true });

const close = () => {
  emit('close');
};

const save = () => {
  if (!form.title.trim()) return;
  
  emit('save', {
    title: form.title,
    description: form.description,
    dueDate: form.dueDate,
    column: form.column,
  });
};
</script>