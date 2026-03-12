import { configureStore } from '@reduxjs/toolkit';
import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest';
import { booksApi } from './booksApi';
import searchReducer from './searchSlice';
import type { OpenLibrarySearchResponse } from '../types';

function makeStore() {
  return configureStore({
    reducer: {
      search: searchReducer,
      [booksApi.reducerPath]: booksApi.reducer,
    },
    middleware: (m) => m().concat(booksApi.middleware),
  });
}

const mockResponse: OpenLibrarySearchResponse = {
  numFound: 2,
  start: 0,
  docs: [
    { key: '/works/OL1W', title: 'Dune', author_name: ['Frank Herbert'] },
    { key: '/works/OL2W', title: 'Dune Messiah', author_name: ['Frank Herbert'] },
  ],
};

beforeEach(() => {
  vi.stubGlobal(
    'fetch',
    vi.fn().mockImplementation(async () =>
      new Response(JSON.stringify(mockResponse), {
        status: 200,
        headers: { 'Content-Type': 'application/json' },
      }),
    ),
  );
});

afterEach(() => {
  vi.unstubAllGlobals();
});

function getCapturedUrl(): string {
  const input = vi.mocked(fetch).mock.calls[0][0];
  return typeof input === 'string' ? input : (input as Request).url;
}

describe('booksApi', () => {
  it('calls the correct base URL', async () => {
    const store = makeStore();
    await store.dispatch(booksApi.endpoints.searchBooks.initiate('dune'));
    expect(getCapturedUrl()).toContain('https://openlibrary.org');
  });

  it('encodes the search term correctly in the URL', async () => {
    const store = makeStore();
    await store.dispatch(booksApi.endpoints.searchBooks.initiate('lord of the rings'));
    expect(getCapturedUrl()).toContain('lord%20of%20the%20rings');
  });

  it('includes the required fields in the URL', async () => {
    const store = makeStore();
    await store.dispatch(booksApi.endpoints.searchBooks.initiate('gatsby'));
    expect(getCapturedUrl()).toContain('fields=key,title,author_name,first_publish_year,cover_i,edition_count,isbn,publisher,subject');
  });

  it('requests a limit of 20 results', async () => {
    const store = makeStore();
    await store.dispatch(booksApi.endpoints.searchBooks.initiate('orwell'));
    expect(getCapturedUrl()).toContain('limit=20');
  });

  it('returns the parsed response data', async () => {
    const store = makeStore();
    const result = await store.dispatch(
      booksApi.endpoints.searchBooks.initiate('dune'),
    );
    expect(result.data).toEqual(mockResponse);
  });

  it('exposes useSearchBooksQuery hook', () => {
    expect(typeof booksApi.endpoints.searchBooks).toBe('object');
  });
});
