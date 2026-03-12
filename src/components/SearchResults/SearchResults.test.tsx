import { render, screen } from '@testing-library/react';
import { ThemeProvider } from 'styled-components';
import { describe, it, expect, vi } from 'vitest';
import { SearchResults } from './SearchResults';
import { theme } from '../../theme';
import type { OpenLibrarySearchResponse } from '../../types';

vi.mock('../SkeletonResults/SkeletonResults', () => ({
    SkeletonResults: () => <div data-testid="skeleton-results" />,
}));

vi.mock('../BookCard/BookCard', () => ({
    BookCard: ({ book }: { book: { title: string } }) => (
        <div data-testid="book-card">{book.title}</div>
    ),
}));

function renderSearchResults(props: Partial<React.ComponentProps<typeof SearchResults>> = {}) {
    const defaultProps = {
        isLoading: false,
        isFetching: false,
        isError: false,
        hasQuery: true,
    };
    return render(
        <ThemeProvider theme={theme}>
            <SearchResults {...defaultProps} {...props} />
        </ThemeProvider>,
    );
}

const sampleData: OpenLibrarySearchResponse = {
    numFound: 2,
    start: 0,
    docs: [
        { key: '/works/OL1W', title: 'Book One' },
        { key: '/works/OL2W', title: 'Book Two' },
    ],
};

describe('SearchResults', () => {
    it('renders nothing when hasQuery is false', () => {
        const { container } = renderSearchResults({ hasQuery: false });
        expect(container).toBeEmptyDOMElement();
    });

    it('shows skeletons while loading with no data', () => {
        renderSearchResults({ isLoading: true });
        expect(screen.getByTestId('skeleton-results')).toBeInTheDocument();
    });

    it('shows skeletons while fetching with no data', () => {
        renderSearchResults({ isFetching: true, data: undefined });
        expect(screen.getByTestId('skeleton-results')).toBeInTheDocument();
    });

    it('does not show skeletons when fetching but data is already present', () => {
        renderSearchResults({ isFetching: true, data: sampleData });
        expect(screen.queryByTestId('skeleton-results')).not.toBeInTheDocument();
    });

    it('shows error message when isError is true', () => {
        renderSearchResults({ isError: true });
        expect(screen.getByText(/something went wrong/i)).toBeInTheDocument();
    });

    it('shows empty state when data has no docs', () => {
        renderSearchResults({ data: { numFound: 0, start: 0, docs: [] } });
        expect(screen.getByText('No books found')).toBeInTheDocument();
    });

    it('renders a BookCard for each doc', () => {
        renderSearchResults({ data: sampleData });
        const cards = screen.getAllByTestId('book-card');
        expect(cards).toHaveLength(2);
        expect(screen.getByText('Book One')).toBeInTheDocument();
        expect(screen.getByText('Book Two')).toBeInTheDocument();
    });

    it('renders no BookCards when data is undefined', () => {
        renderSearchResults({ data: undefined });
        expect(screen.queryByTestId('book-card')).not.toBeInTheDocument();
    });
});
