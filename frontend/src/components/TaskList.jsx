import React, { useRef } from 'react';
import TaskItem from './TaskItem';

function TaskList({ tasks, onEdit, onDelete, onToggle }) {
    const carouselRef = useRef(null);
    // Duplicate tasks 3 times for endless carousel effect
    const displayTasks = tasks.length > 0 ? [...tasks, ...tasks, ...tasks] : [];
    
    return (
        <div className="carousel">
            {displayTasks.length === 0 ? (
                <div className="empty">No tasks available.</div>
            ) : (
                displayTasks.map((task, idx) => (
                    <TaskItem
                        key={task.id + '-' + idx}
                        task={task}
                        onEdit={() => onEdit(task)}
                        onDelete={() => onDelete(task.id)}
                        onToggle={() => onToggle(task.id)}
                    />
                ))
            )}
        </div>
    );
}

export default TaskList;
