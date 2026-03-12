import { render, screen, fireEvent } from '@testing-library/react';
import { ThemeProvider } from 'styled-components';
import { Provider } from 'react-redux';
import { configureStore } from '@reduxjs/toolkit';
import { describe, it, expect, vi } from 'vitest';
import { SearchBar } from './SearchBar';
import { theme } from '../../theme';
import searchReducer from '../../store/searchSlice';
import { booksApi } from '../../store/booksApi';

vi.mock('../SearchResults/SearchResults', () => ({
    SearchResults: () => <div data-testid="search-results" />,
}));

function makeStore() {
    return configureStore({
        reducer: {
            search: searchReducer,
            [booksApi.reducerPath]: booksApi.reducer,
        },
        middleware: (getDefaultMiddleware) =>
            getDefaultMiddleware().concat(booksApi.middleware),
    });
}

function renderSearchBar(props: Partial<React.ComponentProps<typeof SearchBar>> = {}) {
    const store = makeStore();
    const defaultProps = {
        isSearchLoading: false,
        isFetching: false,
        isError: false,
        hasQuery: false,
    };
    return {
        store,
        ...render(
            <Provider store={store}>
                <ThemeProvider theme={theme}>
                    <SearchBar {...defaultProps} {...props} />
                </ThemeProvider>
            </Provider>,
        ),
    };
}

describe('SearchBar', () => {
    it('renders the search input', () => {
        renderSearchBar();
        expect(screen.getByPlaceholderText('Search books, authors, subjects…')).toBeInTheDocument();
    });

    it('does not show the clear button when input is empty', () => {
        renderSearchBar();
        expect(screen.queryByRole('button', { name: /clear search/i })).not.toBeInTheDocument();
    });

    it('shows the clear button when input has a value', () => {
        renderSearchBar();
        const input = screen.getByPlaceholderText('Search books, authors, subjects…');
        fireEvent.change(input, { target: { value: 'gatsby' } });
        expect(screen.getByRole('button', { name: /clear search/i })).toBeInTheDocument();
    });

    it('updates the input value as the user types', () => {
        renderSearchBar();
        const input = screen.getByPlaceholderText('Search books, authors, subjects…');
        fireEvent.change(input, { target: { value: 'dune' } });
        expect(input).toHaveValue('dune');
    });

    it('dispatches setQuery to the store on change', () => {
        const { store } = renderSearchBar();
        const input = screen.getByPlaceholderText('Search books, authors, subjects…');
        fireEvent.change(input, { target: { value: 'orwell' } });
        expect(store.getState().search.query).toBe('orwell');
    });

    it('clears the input when the clear button is clicked', () => {
        const { store } = renderSearchBar();
        const input = screen.getByPlaceholderText('Search books, authors, subjects…');
        fireEvent.change(input, { target: { value: 'tolkien' } });
        fireEvent.click(screen.getByRole('button', { name: /clear search/i }));
        expect(input).toHaveValue('');
        expect(store.getState().search.query).toBe('');
    });

    it('hides the clear button after clearing', () => {
        renderSearchBar();
        const input = screen.getByPlaceholderText('Search books, authors, subjects…');
        fireEvent.change(input, { target: { value: 'hemingway' } });
        fireEvent.click(screen.getByRole('button', { name: /clear search/i }));
        expect(screen.queryByRole('button', { name: /clear search/i })).not.toBeInTheDocument();
    });

    it('closes the dropdown on Escape', () => {
        renderSearchBar({ hasQuery: true });
        const input = screen.getByPlaceholderText('Search books, authors, subjects…');
        fireEvent.change(input, { target: { value: 'kafka' } });
        expect(screen.getByRole('listbox')).toBeInTheDocument();
        fireEvent.keyDown(input, { key: 'Escape' });
        expect(screen.queryByRole('listbox')).not.toBeInTheDocument();
    });

    it('does not render the dropdown when hasQuery is false', () => {
        renderSearchBar({ hasQuery: false });
        const input = screen.getByPlaceholderText('Search books, authors, subjects…');
        fireEvent.change(input, { target: { value: 'camus' } });
        expect(screen.queryByRole('listbox')).not.toBeInTheDocument();
    });

    it('shows the result count when data is provided and not loading', () => {
        renderSearchBar({
            hasQuery: true,
            isSearchLoading: false,
            data: { numFound: 1234, start: 0, docs: [] },
        });
        const input = screen.getByPlaceholderText('Search books, authors, subjects…');
        fireEvent.change(input, { target: { value: 'proust' } });
        expect(screen.getByText('1,234 results')).toBeInTheDocument();
    });

    it('does not show the result count while loading', () => {
        renderSearchBar({
            hasQuery: true,
            isSearchLoading: true,
            data: { numFound: 500, start: 0, docs: [] },
        });
        const input = screen.getByPlaceholderText('Search books, authors, subjects…');
        fireEvent.change(input, { target: { value: 'dostoevsky' } });
        expect(screen.queryByText(/results/)).not.toBeInTheDocument();
    });
});
