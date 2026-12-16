<script setup>
import { ref, computed } from 'vue'

// Текст из поля ввода
const newTaskText = ref('')

// Массив задач. У каждой задачи есть isEditing — флаг режима редактирования
const tasks = ref([
  { id: 1, text: 'Разобраться с Vue 3', done: true, isEditing: false },
  { id: 2, text: 'Написать To-Do лист', done: false, isEditing: false }
])

const filter = ref('all')

const filteredTasks = computed(() => {
  if (filter.value === 'active') {
    return tasks.value.filter(t => !t.done)
  }
  if (filter.value === 'done') {
    return tasks.value.filter(t => t.done)
  }
  return tasks.value
})

// Добавление новой задачи
function addTask() {
  if (newTaskText.value.trim() === '') return

  tasks.value.push({
    id: Date.now(),
    text: newTaskText.value.trim(),
    done: false,
    isEditing: false
  })

  newTaskText.value = ''
}

// Удаление задачи по id
function deleteTask(id) {
  tasks.value = tasks.value.filter(task => task.id !== id)
}

// Переключение статуса "выполнено"
function toggleDone(task) {
  task.done = !task.done
}

// Включить режим редактирования
function startEditing(task) {
  task.isEditing = true
}

// Выключить режим редактирования (сохранить изменения)
function stopEditing(task) {
  task.isEditing = false
  // Если после редактирования текст пустой — удаляем задачу
  if (task.text.trim() === '') {
    deleteTask(task.id)
  } else {
    task.text = task.text.trim()
  }
}
</script>

<template>
  <div class="container">
    <h2>Список задач</h2>

    <!-- Поле ввода и кнопка добавления -->
    <div class="input-group">
      <input
        v-model="newTaskText"
        @keyup.enter="addTask"
        placeholder="Что нужно сделать?"
      />
      <button @click="addTask">Добавить</button>
    </div>

    <div class="filter">
      <button :class="{ active: filter === 'all' }" @click="filter = 'all'">All</button>
      <button :class="{ active: filter === 'active' }" @click="filter = 'active'">Active</button>
      <button :class="{ active: filter === 'done' }" @click="filter = 'done'">Done</button>
    </div>

    <!-- Список дел -->
    <ul class="task-list">
      <li
        v-for="task in filteredTasks"
        :key="task.id"
        :class="{ completed: task.done }"
      >
        <!-- Режим редактирования -->
        <div v-if="task.isEditing" class="edit-mode">
          <input
            type="text"
            v-model="task.text"
            @keyup.enter="stopEditing(task)"
            @blur="stopEditing(task)"
            class="edit-input"
            autofocus
          />
          <button @click="stopEditing(task)" class="btn-save" title="Сохранить">
            💾
          </button>
        </div>

        <!-- Обычный режим просмотра -->
        <div v-else class="view-mode">
          <label @click="toggleDone(task)">
            <input
              type="checkbox"
              v-model="task.done"
              @click.stop
            />
            <span>{{ task.text }}</span>
          </label>

          <div class="actions">
            <button
              @click="startEditing(task)"
              class="icon-btn"
              title="Редактировать"
            >
              ✏️
            </button>
            <button
              @click="deleteTask(task.id)"
              class="icon-btn delete-btn"
              title="Удалить"
            >
              🗑️
            </button>
          </div>
        </div>
      </li>
    </ul>
  </div>
</template>

<style scoped>
.container {
  max-width: 400px;
  margin: 40px auto;
  font-family: sans-serif;
  background: #ffffff;
  padding: 30px;
  border-radius: 12px;
  box-shadow: 0 10px 25px rgba(0, 0, 0, 0.1);
}

h2 {
  text-align: center;
  color: #2d3436;
  margin-top: 0;
}

.input-group {
  display: flex;
  gap: 10px;
  margin-bottom: 25px;
}

input[type='text'] {
  flex: 1;
  padding: 12px;
  border: 1px solid #dfe6e9;
  border-radius: 6px;
  font-size: 16px;
  outline: none;
}

input[type='text']:focus {
  border-color: #42b883;
}

button {
  padding: 12px 20px;
  background-color: #42b883;
  color: white;
  border: none;
  border-radius: 6px;
  cursor: pointer;
  font-weight: bold;
  font-size: 16px;
  transition: background 0.2s;
}

button:hover {
  background-color: #33a06f;
}

button:active {
  transform: translateY(2px);
}

.task-list {
  list-style: none;
  padding: 0;
  margin: 0;
}

.task-list li {
  padding: 12px 0;
  border-bottom: 1px solid #f1f2f6;
  font-size: 16px;
  transition: all 0.3s ease;
}

.task-list li:last-child {
  border-bottom: none;
}

.task-list label {
  display: flex;
  align-items: center;
  gap: 12px;
  cursor: pointer;
  flex: 1;
  user-select: none;
}

input[type='checkbox'] {
  width: 18px;
  height: 18px;
  cursor: pointer;
}

/* Зачёркивание выполненных задач */
.completed .view-mode label span {
  text-decoration: line-through;
  color: #b2bec3;
}

/* Режим просмотра */
.view-mode {
  display: flex;
  justify-content: space-between;
  align-items: center;
  width: 100%;
}

/* Режим редактирования */
.edit-mode {
  display: flex;
  gap: 8px;
  width: 100%;
}

.edit-input {
  flex: 1;
  padding: 6px 10px;
  font-size: 16px;
  border: 1px solid #dfe6e9;
  border-radius: 6px;
  outline: none;
}

.edit-input:focus {
  border-color: #42b883;
}

.btn-save {
  padding: 6px 12px;
  font-size: 14px;
}

/* Кнопки действий */
.actions {
  display: flex;
  gap: 6px;
}

.icon-btn {
  background: none;
  border: none;
  cursor: pointer;
  font-size: 18px;
  padding: 4px 6px;
  border-radius: 4px;
  transition: background 0.2s;
  color: #2d3436;
}

.icon-btn:hover {
  background: #f1f2f6;
}

.delete-btn:hover {
  background: #ffeaea;
}

.filter button {
  background: #000000;
  color: #ffffff;
  padding: 8px 14px;
  font-size: 14px;
  font-weight: 600;
}

.filters button:hover {
  background: #2c2c2c;
}

.filters button:active {
  background: #4b4b4b;
}
</style>