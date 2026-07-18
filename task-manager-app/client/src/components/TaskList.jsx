import TaskItem from './TaskItem.jsx';

export default function TaskList({ tasks, onUpdateStatus, onDelete }) {
  if (tasks.length === 0) {
    return <p className="empty-state">No tasks match this filter yet.</p>;
  }

  return (
    <ul className="task-list">
      {tasks.map((task) => (
        <TaskItem
          key={task.id}
          task={task}
          onUpdateStatus={onUpdateStatus}
          onDelete={onDelete}
        />
      ))}
    </ul>
  );
}
