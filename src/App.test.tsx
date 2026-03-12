import { render, screen, act } from '@testing-library/react';
import { Provider } from 'react-redux';
import { configureStore } from '@reduxjs/toolkit';
import { ThemeProvider } from 'styled-components';
import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest';
import App from './App';
import { theme } from './theme';
import searchReducer from './store/searchSlice';

vi.mock('./components/SearchBar/SearchBar', () => ({
    SearchBar: (props: Record<string, unknown>) => (
        <div data-testid="search-bar">
            <span data-testid="has-query">{String(props.hasQuery)}</span>
        </div>
    ),
}));

vi.mock('./store/booksApi', () => ({
    booksApi: {
        reducerPath: 'booksApi',
        reducer: (s = {}) => s,
        middleware: () => (next: (a: unknown) => unknown) => (action: unknown) => next(action),
    },
    useSearchBooksQuery: () => ({ data: undefined, isLoading: false, isFetching: false, isError: false }),
}));

function renderApp() {
    const store = configureStore({
        reducer: { search: searchReducer, booksApi: (s = {}) => s },
    });
    return {
        store,
        ...render(
            <Provider store={store}>
                <ThemeProvider theme={theme}>
                    <App />
                </ThemeProvider>
            </Provider>,
        ),
    };
}

beforeEach(() => { vi.useFakeTimers(); });
afterEach(() => { vi.useRealTimers(); });

describe('App', () => {
    it('renders the logo and search bar', () => {
        renderApp();
        expect(screen.getByText('Search')).toBeInTheDocument();
        expect(screen.getByTestId('search-bar')).toBeInTheDocument();
    });

    it('passes hasQuery=false until debounce delay with 3+ character query', () => {
        const { store } = renderApp();
        act(() => { store.dispatch({ type: 'search/setQuery', payload: 'dune' }); });
        expect(screen.getByTestId('has-query').textContent).toBe('false');
        act(() => { vi.advanceTimersByTime(350); });
        expect(screen.getByTestId('has-query').textContent).toBe('true');
    });

    it('never sets hasQuery=true for queries shorter than 3 characters', () => {
        const { store } = renderApp();
        act(() => { store.dispatch({ type: 'search/setQuery', payload: 'du' }); });
        act(() => { vi.advanceTimersByTime(350); });
        expect(screen.getByTestId('has-query').textContent).toBe('false');
    });
});
