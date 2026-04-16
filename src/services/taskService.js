let tasks = [];

const reset = () => {
  tasks = [];
};

const getAll = () => tasks;

const create = (data) => {
  const task = {
    id: Date.now().toString(),
    title: data.title,
    status: 'pending',
    createdAt: new Date(),
    completedAt: null
  };

  tasks.push(task);
  return task;
};

const getByStatus = (status) => {
  return tasks.filter(t => t.status === status);
};
const assignTask = (id, assignee) => {
  const task = tasks.find(t => t.id === id);
  if (!task) return null;

  task.assignee = assignee;
  return task;
};
const getPaginated = (page, limit) => {
  const start = (page - 1) * limit;
  return tasks.slice(start, start + limit);
};

const getStats = () => {
  return {
    total: tasks.length,
    completed: tasks.filter(t => t.status === 'completed').length,
    pending: tasks.filter(t => t.status === 'pending').length
  };
};

const update = (id, data) => {
  const task = tasks.find(t => t.id === id);
  if (!task) return null;

  Object.assign(task, data);
  return task;
};

const remove = (id) => {
  const index = tasks.findIndex(t => t.id === id);
  if (index === -1) return false;

  tasks.splice(index, 1);
  return true;
};

const completeTask = (id) => {
  const task = tasks.find(t => t.id === id);
  if (!task) return null;

  task.status = 'completed';
  task.completedAt = new Date();
  return task;
};

module.exports = {
  getAll,
  create,
  getByStatus,
  getPaginated,
  getStats,
  update,
  remove,
  completeTask,
  assignTask,
  reset
};