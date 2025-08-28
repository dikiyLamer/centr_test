import { DEFAULT_PAGINATION_SIZE } from "../constants/common";
import Book from "../models/Book";
import { PaginatedBooks } from "../types/books";
import { Pagination } from "../types/common";

export const getAllBooks = async ({ page, size }: Pagination): Promise<PaginatedBooks> => {
    const total = await Book.find().countDocuments();

    if (!page || isNaN(page) || !size || isNaN(size)) {
        const books = await Book.find({}, { _id: 0, 'author.country': 0 });
        const pagination = { page: 1, size: DEFAULT_PAGINATION_SIZE, total };
        return {
            books, pagination
        }
    }
    const books = await Book.find({}, { _id: 0, 'author.country': 0 }).sort({ 'title': 1 }).limit(size).skip((page - 1) * size);
    const pagination = {
        page, size, total
    }
    return {
        books, pagination
    }
}