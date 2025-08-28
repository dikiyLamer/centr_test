import { Pagination } from "./common";

export type CreateBookDTO = {
    title: string;
    author: {
        name: string;
        country: string;
    };
}

export type BookResponse = {
    title: string;
    author: {
        name: string;
        country: string;
    };
}

export type PaginatedBooks = {
    books: BookResponse[],
    pagination: Pagination
}