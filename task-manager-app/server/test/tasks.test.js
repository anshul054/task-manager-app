const assert = require('assert');
const { PriorityQueue, orderByUrgency } = require('../utils/priorityQueue');

function testPriorityQueueOrdersByScoreAscending() {
  const pq = new PriorityQueue((a, b) => a.score - b.score);
  pq.insert({ label: 'low', score: 30 });
  pq.insert({ label: 'high', score: 5 });
  pq.insert({ label: 'medium', score: 15 });

  assert.strictEqual(pq.extractMin().label, 'high');
  assert.strictEqual(pq.extractMin().label, 'medium');
  assert.strictEqual(pq.extractMin().label, 'low');
  assert.strictEqual(pq.isEmpty(), true);
  console.log('✓ PriorityQueue orders items by ascending score');
}

function testOrderByUrgencyPutsHighPriorityFirst() {
  const now = new Date('2026-07-18T00:00:00.000Z');
  const tasks = [
    { id: '1', title: 'Low priority, due soon', priority: 3, dueDate: '2026-07-19' },
    { id: '2', title: 'High priority, due later', priority: 1, dueDate: '2026-08-01' },
    { id: '3', title: 'High priority, due soon', priority: 1, dueDate: '2026-07-19' },
  ];

  const ordered = orderByUrgency(tasks);
  // Both priority-1 tasks should come before the priority-3 task
  const ids = ordered.map((t) => t.id);
  assert.ok(ids.indexOf('3') < ids.indexOf('1'));
  assert.ok(ids.indexOf('2') < ids.indexOf('1'));
  console.log('✓ orderByUrgency ranks higher priority tasks above lower priority ones');
}

function testEmptyQueueReturnsNull() {
  const pq = new PriorityQueue();
  assert.strictEqual(pq.extractMin(), null);
  console.log('✓ Empty PriorityQueue returns null on extractMin');
}

function run() {
  testPriorityQueueOrdersByScoreAscending();
  testOrderByUrgencyPutsHighPriorityFirst();
  testEmptyQueueReturnsNull();
  console.log('\nAll tests passed.');
}

run();
