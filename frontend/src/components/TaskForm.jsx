import React, { useState, useEffect } from 'react';

const initialState = {
  title: '',
  description: '',
  priority: 'medium',
};

function TaskForm({ onAdd, onEdit, editingTask, setEditingTask }) {
  const [form, setForm] = useState(initialState);

  useEffect(() => {
    if (editingTask) {
      setForm({
        title: editingTask.title,
        description: editingTask.description,
        priority: editingTask.priority,
      });
    } else {
      setForm(initialState);
    }
  }, [editingTask]);

  const handleChange = e => {
    const { name, value } = e.target;
    setForm(f => ({ ...f, [name]: value }));
  };

  const handleSubmit = e => {
    e.preventDefault();
    if (!form.title.trim()) return;
    if (editingTask) {
      onEdit(editingTask.id, form);
    } else {
      onAdd(form);
    }
    setForm(initialState);
    setEditingTask(null);
  };

  return (
    <form className="task-form" onSubmit={handleSubmit}>
      <input
        name="title"
        value={form.title}
        onChange={handleChange}
        placeholder="Task title"
        required
      />
      <textarea
        name="description"
        value={form.description}
        onChange={handleChange}
        placeholder="Description"
      />
      <select name="priority" value={form.priority} onChange={handleChange}>
        <option value="low">Low</option>
        <option value="medium">Medium</option>
        <option value="high">High</option>
      </select>
      <button type="submit">{editingTask ? 'Update Task' : 'Add Task'}</button>
      {editingTask && (
        <button type="button" onClick={() => setEditingTask(null)}>
          Cancel
        </button>
      )}
    </form>
  );
}

export default TaskForm;
