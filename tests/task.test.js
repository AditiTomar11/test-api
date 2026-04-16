const request = require('supertest');
const app = require('../src/app');
const taskService = require('../src/services/taskService');

describe('Tasks API Endpoints', () => {

  beforeEach(() => {
    taskService.reset();
  });

  it('should return empty list initially', async () => {
    const res = await request(app).get('/tasks');
    expect(res.statusCode).toBe(200);
    expect(res.body).toEqual([]);
  });

  it('should create a task', async () => {
    const res = await request(app)
      .post('/tasks')
      .send({ title: 'Task A' });

    expect(res.statusCode).toBe(201);
    expect(res.body.title).toBe('Task A');
  });

  it('should fetch task by id', async () => {
    const created = await request(app)
      .post('/tasks')
      .send({ title: 'Task A' });

    const res = await request(app).get(`/tasks/${created.body.id}`);

    expect(res.statusCode).toBe(200);
    expect(res.body.id).toBe(created.body.id);
  });

  it('should return 404 for invalid task', async () => {
    const res = await request(app).get('/tasks/invalid');
    expect(res.statusCode).toBe(404);
  });

  it('should complete a task', async () => {
    const created = await request(app)
      .post('/tasks')
      .send({ title: 'Task A' });

    const res = await request(app)
      .patch(`/tasks/${created.body.id}/complete`);

    expect(res.statusCode).toBe(200);
    expect(res.body.status).toBe('completed');
  });

  it('should delete a task', async () => {
    const created = await request(app)
      .post('/tasks')
      .send({ title: 'Task A' });

    const res = await request(app)
      .delete(`/tasks/${created.body.id}`);

    expect(res.statusCode).toBe(204);
  });

  it('should filter by status', async () => {
    await request(app).post('/tasks').send({ title: 'A' });

    const res = await request(app).get('/tasks?status=pending');

    expect(res.statusCode).toBe(200);
    res.body.forEach(t => {
      expect(t.status).toBe('pending');
    });
  });

  it('should return stats', async () => {
    await request(app).post('/tasks').send({ title: 'A' });

    const res = await request(app).get('/tasks/stats');

    expect(res.statusCode).toBe(200);
    expect(res.body).toHaveProperty('total');
  });
 it('should update a task', async () => {
  const created = await request(app)
    .post('/tasks')
    .send({ title: 'Old' });

  const res = await request(app)
    .put(`/tasks/${created.body.id}`)
    .send({ title: 'New' });

  expect(res.statusCode).toBe(200);
  expect(res.body.title).toBe('New');
 });
 it('should reject invalid update', async () => {
  const created = await request(app)
    .post('/tasks')
    .send({ title: 'Task' });

  const res = await request(app)
    .put(`/tasks/${created.body.id}`)
    .send({}); // invalid payload

  expect(res.statusCode).toBe(400);
 });
 it('should paginate tasks', async () => {
  await request(app).post('/tasks').send({ title: 'A' });
  await request(app).post('/tasks').send({ title: 'B' });
  await request(app).post('/tasks').send({ title: 'C' });

  const res = await request(app).get('/tasks?page=1&limit=2');

  expect(res.statusCode).toBe(200);
  expect(res.body.length).toBe(2);
 });
  it('should filter completed tasks', async () => {
   const created = await request(app)
    .post('/tasks')
    .send({ title: 'Task' });

   await request(app)
    .patch(`/tasks/${created.body.id}/complete`);

   const res = await request(app).get('/tasks?status=completed');

  expect(res.statusCode).toBe(200);
  expect(res.body.length).toBe(1);
 });
 it('should handle unknown status filter gracefully', async () => {
  const res = await request(app).get('/tasks?status=unknown');

  expect(res.statusCode).toBe(200);
  expect(res.body).toEqual([]);
 });
 it('should return 404 when updating non-existent task', async () => {
  const res = await request(app)
    .put('/tasks/invalid-id')
    .send({ title: 'New' });

  expect(res.statusCode).toBe(404);
 });
 it('should return 404 when completing non-existent task', async () => {
  const res = await request(app)
    .patch('/tasks/invalid-id/complete');

  expect(res.statusCode).toBe(404);
 });
 it('should return 404 when deleting already deleted task', async () => {
  const created = await request(app)
    .post('/tasks')
    .send({ title: 'Temp' });

  await request(app).delete(`/tasks/${created.body.id}`);

  const res = await request(app)
    .delete(`/tasks/${created.body.id}`);

  expect(res.statusCode).toBe(404);
 });
 it('should assign a task', async () => {
  const created = await request(app)
    .post('/tasks')
    .send({ title: 'Task' });

  const res = await request(app)
    .patch(`/tasks/${created.body.id}/assign`)
    .send({ assignee: 'Aditi' });

  expect(res.statusCode).toBe(200);
  expect(res.body.assignee).toBe('Aditi');
 });
 it('should return 400 if assignee is missing', async () => {
  const created = await request(app)
    .post('/tasks')
    .send({ title: 'Task' });

  const res = await request(app)
    .patch(`/tasks/${created.body.id}/assign`)
    .send({});

  expect(res.statusCode).toBe(400);
 });
});