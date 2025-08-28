import { Router } from 'express';
import { getAllBooks } from '../services/book';
import { Pagination } from '../types/common';

const router = Router();

// Получить все книги
router.get('/', async (req, res) => {
  const pagination: Pagination = {
    page: Number(req.query.page),
    size: Number(req.query.size),
  }
  try {
    const books = await getAllBooks(pagination);
    res.json(books);
  } catch (err: any) {
    res.status(500).json({ message: err.message });
  }
});

export default router;