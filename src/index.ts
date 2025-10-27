import express from 'express';
import cors from 'cors';
import eventRoute from './routes/event';
import guestRoute from './routes/guest';
import assignmentRoute from './routes/assignment';

const app = express();
app.use(cors());
app.use(express.json());

app.use('/event', eventRoute);
app.use('/guest', guestRoute);
app.use('/assignment', assignmentRoute);

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
