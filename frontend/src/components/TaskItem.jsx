import React from 'react';

function TaskItem({ task, onEdit, onDelete, onToggle }) {
  const priorityColors = {
    low: 'green',
    medium: 'orange',
    high: 'red',
  };

  return (
    <div className={`task-item ${task.completed ? 'completed' : ''}`}>
      <div className="priority-badge" style={{ background: priorityColors[task.priority] }}>
        {task.priority}
      </div>
      <h3>{task.title}</h3>
      <p>{task.description}</p>
      <div className="meta">
        <span>{new Date(task.createdAt).toLocaleString()}</span>
      </div>
      <div className="actions">
        <button onClick={onToggle}>{task.completed ? 'Mark Incomplete' : 'Mark Complete'}</button>
        <button onClick={onEdit}>Edit</button>
        <button onClick={onDelete}>Delete</button>
      </div>
    </div>
  );
}

export default TaskItem;
