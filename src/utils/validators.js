const VALID_STATUSES = ['todo', 'in_progress', 'done'];
const VALID_PRIORITIES = ['low', 'medium', 'high'];

const validateCreateTask = (body) => {
  if (!body.title || typeof body.title !== 'string' || body.title.trim() === '') {
    return 'title is required and must be a non-empty string';
  }
  if (body.status && !VALID_STATUSES.includes(body.status)) {
    return `status must be one of: ${VALID_STATUSES.join(', ')}`;
  }
  if (body.priority && !VALID_PRIORITIES.includes(body.priority)) {
    return `priority must be one of: ${VALID_PRIORITIES.join(', ')}`;
  }
  if (body.dueDate && isNaN(Date.parse(body.dueDate))) {
    return 'dueDate must be a valid ISO date string';
  }
  return null;
};

const validateUpdateTask = (data) => {
  if (!data || Object.keys(data).length === 0) {
    return 'Update data cannot be empty';
  }

  if (data.title !== undefined && typeof data.title !== 'string') {
    return 'Title must be a string';
  }

  if (data.status !== undefined && !['pending', 'completed'].includes(data.status)) {
    return 'Invalid status value';
  }

  return null;
};

module.exports = { validateCreateTask, validateUpdateTask };
