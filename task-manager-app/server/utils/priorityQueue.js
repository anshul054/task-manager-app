/**
 * A simple binary min-heap based Priority Queue.
 *
 * Used by the /api/tasks/next endpoint to efficiently determine the most
 * urgent pending task without re-sorting the entire task list on every
 * request. Urgency score = priority weight combined with days until due date
 * (lower score = more urgent).
 *
 * Time complexity:
 *   - insert: O(log n)
 *   - extractMin: O(log n)
 *   - peek: O(1)
 */
class PriorityQueue {
  constructor(compare) {
    // compare(a, b) should return < 0 if a is "more urgent" than b
    this.heap = [];
    this.compare = compare || ((a, b) => a.score - b.score);
  }

  size() {
    return this.heap.length;
  }

  isEmpty() {
    return this.heap.length === 0;
  }

  peek() {
    return this.heap[0];
  }

  insert(item) {
    this.heap.push(item);
    this._bubbleUp(this.heap.length - 1);
  }

  extractMin() {
    if (this.heap.length === 0) return null;
    const min = this.heap[0];
    const last = this.heap.pop();
    if (this.heap.length > 0) {
      this.heap[0] = last;
      this._bubbleDown(0);
    }
    return min;
  }

  _bubbleUp(index) {
    while (index > 0) {
      const parentIndex = Math.floor((index - 1) / 2);
      if (this.compare(this.heap[index], this.heap[parentIndex]) < 0) {
        this._swap(index, parentIndex);
        index = parentIndex;
      } else {
        break;
      }
    }
  }

  _bubbleDown(index) {
    const n = this.heap.length;
    while (true) {
      let smallest = index;
      const left = 2 * index + 1;
      const right = 2 * index + 2;

      if (left < n && this.compare(this.heap[left], this.heap[smallest]) < 0) {
        smallest = left;
      }
      if (right < n && this.compare(this.heap[right], this.heap[smallest]) < 0) {
        smallest = right;
      }
      if (smallest === index) break;

      this._swap(index, smallest);
      index = smallest;
    }
  }

  _swap(i, j) {
    [this.heap[i], this.heap[j]] = [this.heap[j], this.heap[i]];
  }
}

/**
 * Computes an urgency score for a task: lower score = more urgent.
 * Combines explicit priority (1 = high, 2 = medium, 3 = low) with how soon
 * the due date is, so an old high-priority task always outranks a
 * far-off low-priority one.
 */
function urgencyScore(task, now = new Date()) {
  const due = new Date(task.dueDate);
  const daysUntilDue = (due - now) / (1000 * 60 * 60 * 24);
  const priorityWeight = task.priority * 1000;
  return priorityWeight + daysUntilDue;
}

/**
 * Given a list of pending tasks, returns them ordered from most to least
 * urgent using the min-heap above (instead of Array.prototype.sort, to
 * demonstrate an explicit heap-based approach).
 */
function orderByUrgency(tasks) {
  const pq = new PriorityQueue((a, b) => a.score - b.score);
  const now = new Date();

  tasks.forEach((task) => {
    pq.insert({ task, score: urgencyScore(task, now) });
  });

  const ordered = [];
  while (!pq.isEmpty()) {
    ordered.push(pq.extractMin().task);
  }
  return ordered;
}

module.exports = { PriorityQueue, urgencyScore, orderByUrgency };
