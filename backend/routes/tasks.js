import express from 'express';
import validateTaskInput from '../middleware/validation.js';

const router = express.Router();

// Hypothetical definition of the task model
// const taskModel = {
//     id: Number,
//     title: String,
//     description: String,
//     completed: Boolean,
//     createdAt: Date,
//     priority: 'low' | 'medium'| 'high'
// };

// In-memory task storage
const tasks = [
  {
    id: 1,
    title: "Buy groceries",
    description: "Milk, bread, eggs, coffee",
    completed: true,
    createdAt: new Date("2025-08-25T09:30:00"),
    priority: "medium"
  },
  {
    id: 2,
    title: "Morning workout",
    description: "30 min run + 15 min stretching",
    completed: false,
    createdAt: new Date("2025-08-23T07:00:00"),
    priority: "low"
  },
  {
    id: 3,
    title: "Call the bank",
    description: "Ask about new credit card limit",
    completed: true,
    createdAt: new Date("2025-08-25T11:00:00"),
    priority: "high"
  },
  {
    id: 4,
    title: "Clean apartment",
    description: "Vacuum, mop, dishes, laundry",
    completed: false,
    createdAt: new Date("2025-08-22T16:30:00"),
    priority: "low"
  },
  {
    id: 5,
    title: "Read a book",
    description: "Finish reading 'The Alchemist'",
    completed: false,
    createdAt: new Date("2025-08-21T10:15:00"),
    priority: "medium"
  }
];

// Required Endpoints

// Get all tasks
router.get('/', (req, res) => {
    res.json(tasks);
});

// Create a new task
router.post('/', (req, res) => {
    const errors = validateTaskInput(req.body);
    if (errors.length > 0) {
        return res.status(400).json({ errors });
    }
    const newTask = {
        id: tasks.length > 0 ? Math.max(...tasks.map(t => t.id)) + 1 : 1,
        title: req.body.title,
        description: req.body.description,
        completed: false,
        createdAt: new Date(),
        priority: req.body.priority
    };
    tasks.push(newTask);
    res.status(201).json(newTask);
});

// Update a task, and assume that only the properties provided in the request body will be updated
router.put('/:id', (req, res) => {
    // the id of the task is a path parameter
    const taskId = parseInt(req.params.id);
    // get the task in the tasks array by its id, if it exists, otherwise return undefined
    const task = tasks.find(t => t.id === taskId);
    if (!task) {
        return res.status(404).json({ message: "Task not found" });
    }

    // Validate the request body
    const errors = validateTaskInput(req.body, true);
    if (errors.length > 0) {
        return res.status(400).json({ errors });
    }

    // Update task properties, making sure to only update provided fields,
    // and otherwise keep existing values
    task.title = req.body.title !== undefined ? req.body.title : task.title;
    task.description = req.body.description !== undefined ? req.body.description : task.description;
    task.completed = req.body.completed !== undefined ? req.body.completed : task.completed;
    task.priority = req.body.priority !== undefined ? req.body.priority : task.priority;
    res.json(task);
});

// delete a task
router.delete('/:id', (req, res) => {
    // the id of the task is a path parameter
    const taskId = parseInt(req.params.id);
    // get the index of the desired task by its id, if it exists, otherwise return -1
    const taskIndex = tasks.findIndex(t => t.id === taskId);
    if (taskIndex === -1) {
        return res.status(404).json({ message: "Task not found" });
    }
    // remove the task from the array
    tasks.splice(taskIndex, 1);
    res.status(204).send();
});

// toggle task completion status
router.patch('/:id/toggle', (req, res) => {
    // the id of the task is a path parameter
    const taskId = parseInt(req.params.id);
    // get the task in the tasks array by its id, if it exists, otherwise return undefined
    const task = tasks.find(t => t.id === taskId);
    if (!task) {
        return res.status(404).json({ message: "Task not found" });
    }
    // toggle the completed status
    task.completed = !task.completed;
    res.json(task);
});

export default router;
