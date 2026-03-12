import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react';
import type { OpenLibrarySearchResponse } from '../types';

export const booksApi = createApi({
  reducerPath: 'booksApi',
  baseQuery: fetchBaseQuery({ baseUrl: 'https://openlibrary.org' }),
  endpoints: (builder) => ({
    searchBooks: builder.query<OpenLibrarySearchResponse, string>({
      query: (searchTerm) =>
        `/search.json?q=${encodeURIComponent(searchTerm)}&limit=20&fields=key,title,author_name,first_publish_year,cover_i,edition_count,isbn,publisher,subject`,
      keepUnusedDataFor: 300,
    }),
  }),
});

export const { useSearchBooksQuery } = booksApi;
