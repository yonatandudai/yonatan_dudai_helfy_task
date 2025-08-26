import express from 'express';
import cors from 'cors';
import taskRouter from './routes/tasks.js';

const app = express();
const port = 4000;

app.use(cors());
app.use(express.json());

app.use('/api/tasks', taskRouter);

app.listen(port, () => {
    console.log(`Server is running on http://localhost:${port}`);
});
