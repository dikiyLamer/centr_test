import express, { Application } from 'express';
import cors from 'cors';
import mongoose from 'mongoose';
import dotenv from 'dotenv';
import booksRoutes from './routes/book';


(async function () {
  {
    dotenv.config();

    const app: Application = express();
    const PORT = process.env.PORT || 3000;

    app.use(cors());
    app.use(express.json());

    try {
      await mongoose.connect(process.env.MONGO_URI!);
      console.log('Подключено к БД');
    } catch (e) {
      console.error('Ошибка подключения к БД:', e)
    }

    app.use('/api/v1/books', booksRoutes);
    app.get('/', (req, res) => {
      res.send('Сервис живой!');
    });

    app.listen(PORT, () => {
      console.log(`Сервер запущен на порту ${PORT}`);
    });
  }
})()