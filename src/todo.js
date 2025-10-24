const DEFAULT_ID_GENERATOR = () => Date.now();

const normalizeText = (text) => text.replace(/\s+/g, " ").trim();

export const addTask = (tasks, text, options = {}) => {
  if (!Array.isArray(tasks)) {
    throw new TypeError('Tasks collection must be an array');
  }

  const normalizedText = normalizeText(String(text ?? ''));
  if (!normalizedText) {
    return tasks.slice();
  }

  const idGenerator = options.idGenerator ?? DEFAULT_ID_GENERATOR;
  const newTask = {
    id: idGenerator(),
    text: normalizedText,
    completed: Boolean(options.completed ?? false),
  };

  return [...tasks, newTask];
};

export const removeTask = (tasks, taskId) => {
  if (!Array.isArray(tasks)) {
    throw new TypeError('Tasks collection must be an array');
  }

  return tasks.filter((task) => task.id !== taskId);
};

export const filterTasks = (tasks, filters = {}) => {
  if (!Array.isArray(tasks)) {
    throw new TypeError('Tasks collection must be an array');
  }

  const { status = 'all', query = '' } = filters;
  const normalizedQuery = String(query ?? '').trim().toLowerCase();
  const statusFilter = String(status ?? 'all').toLowerCase();

  return tasks.filter((task) => {
    const matchesStatus =
      statusFilter === 'all' ||
      (statusFilter === 'completed' && task.completed) ||
      (statusFilter === 'active' && !task.completed);

    const matchesQuery =
      normalizedQuery === '' || task.text.toLowerCase().includes(normalizedQuery);

    return matchesStatus && matchesQuery;
  });
};

export default {
  addTask,
  removeTask,
  filterTasks,
};
