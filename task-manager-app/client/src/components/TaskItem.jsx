const STATUS_LABELS = {
  todo: 'To do',
  'in-progress': 'In progress',
  done: 'Done',
};

const PRIORITY_LABELS = { 1: 'High', 2: 'Medium', 3: 'Low' };

export default function TaskItem({ task, onUpdateStatus, onDelete }) {
  const isOverdue =
    task.status !== 'done' && new Date(task.dueDate) < new Date(new Date().toDateString());

  return (
    <li className={`task-item priority-${task.priority} ${task.status === 'done' ? 'done' : ''}`}>
      <div className="task-item__main">
        <div className="task-item__title-row">
          <span className="task-item__title">{task.title}</span>
          <span className={`badge badge--priority-${task.priority}`}>
            {PRIORITY_LABELS[task.priority]}
          </span>
        </div>

        {task.description && <p className="task-item__desc">{task.description}</p>}

        <div className="task-item__meta">
          <span className={`badge badge--status-${task.status}`}>
            {STATUS_LABELS[task.status]}
          </span>
          <span className={`task-item__due ${isOverdue ? 'overdue' : ''}`}>
            Due {task.dueDate} {isOverdue && '(overdue)'}
          </span>
        </div>
      </div>

      <div className="task-item__actions">
        <select
          value={task.status}
          onChange={(e) => onUpdateStatus(task.id, e.target.value)}
        >
          <option value="todo">To do</option>
          <option value="in-progress">In progress</option>
          <option value="done">Done</option>
        </select>
        <button className="danger" onClick={() => onDelete(task.id)}>
          Delete
        </button>
      </div>
    </li>
  );
}
