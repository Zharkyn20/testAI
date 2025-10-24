import test from 'node:test';
import assert from 'node:assert/strict';
import { addTask, removeTask, filterTasks } from '../src/todo.js';

test('addTask добавляет новую задачу с обрезанным текстом', () => {
  const tasks = [];
  const idGenerator = () => 1;

  const result = addTask(tasks, '  Купить молоко  ', { idGenerator });

  assert.deepStrictEqual(result, [
    {
      id: 1,
      text: 'Купить молоко',
      completed: false,
    },
  ]);
  assert.deepStrictEqual(tasks, []);
});

test('addTask не добавляет задачу, если текст пустой', () => {
  const tasks = [{ id: 1, text: 'Тестовая задача', completed: false }];

  const result = addTask(tasks, '   ');

  assert.deepStrictEqual(result, tasks);
  assert.notStrictEqual(result, tasks);
});

test('addTask позволяет задать статус выполнения', () => {
  const tasks = [];
  const idGenerator = () => 42;

  const result = addTask(tasks, 'Сдать отчет', { idGenerator, completed: true });

  assert.deepStrictEqual(result, [
    { id: 42, text: 'Сдать отчет', completed: true },
  ]);
});

test('removeTask удаляет задачу по идентификатору', () => {
  const tasks = [
    { id: 1, text: 'A', completed: false },
    { id: 2, text: 'B', completed: true },
  ];

  const result = removeTask(tasks, 1);

  assert.deepStrictEqual(result, [{ id: 2, text: 'B', completed: true }]);
  assert.strictEqual(tasks.length, 2);
});

test('removeTask возвращает исходный список, если задача не найдена', () => {
  const tasks = [{ id: '1', text: 'A', completed: false }];

  const result = removeTask(tasks, 'missing');

  assert.deepStrictEqual(result, tasks);
  assert.notStrictEqual(result, tasks);
});

test('filterTasks возвращает все задачи по умолчанию', () => {
  const tasks = [
    { id: 1, text: 'Купить молоко', completed: false },
    { id: 2, text: 'Сдать отчет', completed: true },
  ];

  assert.deepStrictEqual(filterTasks(tasks), tasks);
});

test('filterTasks фильтрует только выполненные задачи', () => {
  const tasks = [
    { id: 1, text: 'Купить молоко', completed: false },
    { id: 2, text: 'Сдать отчет', completed: true },
  ];

  assert.deepStrictEqual(filterTasks(tasks, { status: 'completed' }), [
    { id: 2, text: 'Сдать отчет', completed: true },
  ]);
});

test('filterTasks фильтрует только активные задачи', () => {
  const tasks = [
    { id: 1, text: 'Купить молоко', completed: false },
    { id: 2, text: 'Сдать отчет', completed: true },
    { id: 3, text: 'Позвонить родителям', completed: false },
  ];

  assert.deepStrictEqual(filterTasks(tasks, { status: 'active' }), [
    { id: 1, text: 'Купить молоко', completed: false },
    { id: 3, text: 'Позвонить родителям', completed: false },
  ]);
});

test('filterTasks учитывает поисковый запрос без регистра', () => {
  const tasks = [
    { id: 1, text: 'Купить молоко', completed: false },
    { id: 2, text: 'Сдать отчет', completed: true },
  ];

  assert.deepStrictEqual(filterTasks(tasks, { query: 'ОТ' }), [
    { id: 2, text: 'Сдать отчет', completed: true },
  ]);
});

test('filterTasks комбинирует фильтр статуса и поиска', () => {
  const tasks = [
    { id: 1, text: 'Купить молоко', completed: false },
    { id: 2, text: 'Сдать отчет', completed: true },
    { id: 3, text: 'Позвонить родителям', completed: false },
  ];

  assert.deepStrictEqual(filterTasks(tasks, { status: 'active', query: 'купить' }), [
    { id: 1, text: 'Купить молоко', completed: false },
  ]);
});
