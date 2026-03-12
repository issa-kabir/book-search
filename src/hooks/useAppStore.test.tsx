import { render, screen } from '@testing-library/react';
import { fireEvent } from '@testing-library/react';
import { Provider } from 'react-redux';
import { configureStore } from '@reduxjs/toolkit';
import { describe, it, expect } from 'vitest';
import { useAppDispatch, useAppSelector } from './useAppStore';
import searchReducer, { setQuery } from '../store/searchSlice';
import { booksApi } from '../store/booksApi';

function makeStore() {
    return configureStore({
        reducer: {
            search: searchReducer,
            [booksApi.reducerPath]: booksApi.reducer,
        },
        middleware: (m) => m().concat(booksApi.middleware),
    });
}

// Minimal test component that exercises both hooks
function TestComponent() {
    const dispatch = useAppDispatch();
    const query = useAppSelector((s) => s.search.query);
    return (
        <>
            <span data-testid="query">{query}</span>
            <button onClick={() => dispatch(setQuery('hello'))}>dispatch</button>
        </>
    );
}

function renderWithStore() {
    const store = makeStore();
    return {
        store,
        ...render(
            <Provider store={store}>
                <TestComponent />
            </Provider>,
        ),
    };
}

describe('useAppStore hooks', () => {
    it('useAppSelector reads initial query from store', () => {
        renderWithStore();
        expect(screen.getByTestId('query').textContent).toBe('');
    });

    it('useAppDispatch dispatches actions that update the store', () => {
        const { store } = renderWithStore();
        fireEvent.click(screen.getByRole('button', { name: 'dispatch' }));
        expect(store.getState().search.query).toBe('hello');
    });

    it('useAppSelector reflects updated store state in the component', () => {
        renderWithStore();
        fireEvent.click(screen.getByRole('button', { name: 'dispatch' }));
        expect(screen.getByTestId('query').textContent).toBe('hello');
    });
});
