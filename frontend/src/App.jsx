import React, { useState, useEffect } from 'react';
import axios from 'axios';
import './styles/main.css';
import './styles/App.css';
import TaskList from './components/TaskList';
import TaskForm from './components/TaskForm';
import TaskFilter from './components/TaskFilter';

const API_URL = 'http://localhost:4000/api/tasks';

function App() {
    const [tasks, setTasks] = useState([]);
    const [filter, setFilter] = useState('all');
    const [editingTask, setEditingTask] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');

    useEffect(() => {
        fetchTasks();
    }, []);

    const fetchTasks = async () => {
        setLoading(true);
        try {
            const response = await axios.get(API_URL);
            setTasks(response.data);
            setError('');
        } catch (error) {
            setError('Error fetching tasks');
        } finally {
            setLoading(false);
        }
    };

    const handleAddTask = async (task) => {
        try {
            await axios.post(API_URL, task);
            await fetchTasks();
        } catch {
            setError('Failed to add task');
        }
    };

    const handleEditTask = async (id, updates) => {
        try {
            await axios.put(`${API_URL}/${id}`, updates);
            setEditingTask(null);
            await fetchTasks();
        } catch {
            setError('Failed to edit task');
        }
    };

    const handleDeleteTask = async (id) => {
        try {
            await axios.delete(`${API_URL}/${id}`);
            await fetchTasks();
        } catch {
            setError('Failed to delete task');
        }
    };

    const handleToggleTask = async (id) => {
        try {
            await axios.patch(`${API_URL}/${id}/toggle`);
            await fetchTasks();
        } catch {
            setError('Failed to toggle task');
        }
    };
    
        const filteredTasks = tasks.filter(task => {
        if (filter === 'completed') return task.completed;
        if (filter === 'pending') return !task.completed;
        return true;
    });

    return (
<div className="app-container">
            <h1>Task List</h1>
            <TaskForm
                onAdd={handleAddTask}
                onEdit={handleEditTask}
                editingTask={editingTask}
                setEditingTask={setEditingTask}
            />
            <TaskFilter filter={filter} setFilter={setFilter} />
            {loading ? (
                <div>Loading...</div>
            ) : error ? (
                <div className="error">{error}</div>
            ) : (
                <TaskList
                    tasks={filteredTasks}
                    onEdit={setEditingTask}
                    onDelete={handleDeleteTask}
                    onToggle={handleToggleTask}
                />
            )}
        </div>
    );
}

export default App;
