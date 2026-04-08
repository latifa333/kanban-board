import { createStore } from 'vuex';
import type { Task, ColumnType } from '../types/task';

interface State {
  tasks: Task[];
}

const STORAGE_KEY = 'kanban-tasks';

function loadTasks(): Task[] {
  const saved = localStorage.getItem(STORAGE_KEY);
  if (saved) {
    return JSON.parse(saved);
  }
  return [
    {
      id: '1',
      title: 'Research Vue 3',
      description: 'Look into composition API and new features',
      dueDate: '2024-12-15',
      column: 'todo',
      createdAt: new Date().toISOString(),
    },
    {
      id: '2',
      title: 'Design wireframes',
      description: 'Create initial mockups for dashboard',
      dueDate: '2024-12-16',
      column: 'inprogress',
      createdAt: new Date().toISOString(),
    },
    {
      id: '3',
      title: 'Write documentation',
      description: 'Document API endpoints',
      dueDate: '2024-12-14',
      column: 'done',
      createdAt: new Date().toISOString(),
    },
  ];
}

export default createStore<State>({
  state: {
    tasks: [],
  },

  getters: {
    getTasksByColumn: (state) => (column: ColumnType) => {
      return state.tasks.filter(task => task.column === column);
    },

    getTaskById: (state) => (id: string) => {
      return state.tasks.find(task => task.id === id);
    },

    taskCountByColumn: (state) => (column: ColumnType) => {
      return state.tasks.filter(task => task.column === column).length;
    },

    allTasks: (state) => state.tasks,
  },

  mutations: {
    SET_TASKS(state, tasks: Task[]) {
      state.tasks = tasks;
    },

    ADD_TASK(state, task: Task) {
      state.tasks.push(task);
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state.tasks));
    },

    UPDATE_TASK(state, updatedTask: Task) {
      const index = state.tasks.findIndex(t => t.id === updatedTask.id);
      if (index !== -1) {
        state.tasks[index] = updatedTask;
        localStorage.setItem(STORAGE_KEY, JSON.stringify(state.tasks));
      }
    },

    DELETE_TASK(state, taskId: string) {
      state.tasks = state.tasks.filter(t => t.id !== taskId);
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state.tasks));
    },

    MOVE_TASK(state, { taskId, newColumn }: { taskId: string; newColumn: ColumnType }) {
      const task = state.tasks.find(t => t.id === taskId);
      if (task) {
        task.column = newColumn;
        localStorage.setItem(STORAGE_KEY, JSON.stringify(state.tasks));
      }
    },

    INIT_STORE(state) {
      state.tasks = loadTasks();
    },
  },

  actions: {
    initialize({ commit }) {
      commit('INIT_STORE');
    },

    addTask({ commit }, task: Omit<Task, 'id' | 'createdAt'>) {
      const newTask: Task = {
        ...task,
        id: Date.now().toString(),
        createdAt: new Date().toISOString(),
      };
      commit('ADD_TASK', newTask);
    },

    updateTask({ commit }, task: Task) {
      commit('UPDATE_TASK', task);
    },

    deleteTask({ commit }, taskId: string) {
      commit('DELETE_TASK', taskId);
    },

    moveTask({ commit }, { taskId, newColumn }: { taskId: string; newColumn: ColumnType }) {
      commit('MOVE_TASK', { taskId, newColumn });
    },
  },
});