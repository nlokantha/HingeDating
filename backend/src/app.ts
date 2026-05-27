import express from 'express';
import cors from "cors"
import { errorHandler } from './middlewares/errorHandler';
import authRoutes from './modules/auth/auth.routes';



export const app = express();

app.use(cors())
app.use(express.json())

app.get('/', (req, res) => {
  res.json({ message: 'Hello, World!' });
});

app.use('/api/auth', authRoutes);




app.use(errorHandler);

