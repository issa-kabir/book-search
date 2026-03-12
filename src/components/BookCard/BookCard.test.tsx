import { render, screen, fireEvent } from '@testing-library/react';
import { ThemeProvider } from 'styled-components';
import { describe, it, expect } from 'vitest';
import { BookCard } from './BookCard';
import { theme } from '../../theme';
import type { OpenLibraryDoc } from '../../types';

function renderWithTheme(ui: React.ReactElement) {
    return render(<ThemeProvider theme={theme}>{ui}</ThemeProvider>);
}

const baseBook: OpenLibraryDoc = {
    key: '/works/OL1234W',
    title: 'The Great Gatsby',
    author_name: ['F. Scott Fitzgerald'],
    first_publish_year: 1925,
    edition_count: 42,
    cover_i: 12345,
};

describe('BookCard', () => {
    it('renders title and author', () => {
        renderWithTheme(<BookCard book={baseBook} />);
        expect(screen.getByText('The Great Gatsby')).toBeInTheDocument();
        expect(screen.getByText('by F. Scott Fitzgerald')).toBeInTheDocument();
    });

    it('renders publication year and edition count', () => {
        renderWithTheme(<BookCard book={baseBook} />);
        expect(screen.getByText('1925 · 42 ed.')).toBeInTheDocument();
    });

    it('renders cover image when cover_i is provided', () => {
        renderWithTheme(<BookCard book={baseBook} />);
        const img = screen.getByRole('img', { name: /Cover of The Great Gatsby/i });
        expect(img).toHaveAttribute('src', 'https://covers.openlibrary.org/b/id/12345-S.jpg');
    });

    it('shows placeholder when no cover_i is provided', () => {
        const bookWithoutCover: OpenLibraryDoc = { ...baseBook, cover_i: undefined };
        renderWithTheme(<BookCard book={bookWithoutCover} />);
        expect(screen.queryByRole('img')).not.toBeInTheDocument();
        expect(screen.getByText('📖')).toBeInTheDocument();
    });

    it('shows placeholder when cover image fails to load', () => {
        renderWithTheme(<BookCard book={baseBook} />);
        const img = screen.getByRole('img');
        fireEvent.error(img);
        expect(screen.queryByRole('img')).not.toBeInTheDocument();
        expect(screen.getByText('📖')).toBeInTheDocument();
    });

    it('renders Amazon link with correct URL', () => {
        renderWithTheme(<BookCard book={baseBook} />);
        const link = screen.getByRole('link', { name: /find on amazon/i });
        expect(link).toHaveAttribute(
            'href',
            'https://www.amazon.co.uk/s?k=The%20Great%20Gatsby%20F.%20Scott%20Fitzgerald&i=stripbooks',
        );
        expect(link).toHaveAttribute('target', '_blank');
        expect(link).toHaveAttribute('rel', 'noopener noreferrer');
    });

    it('renders Amazon link without author when author_name is absent', () => {
        const bookWithoutAuthor: OpenLibraryDoc = { ...baseBook, author_name: undefined };
        renderWithTheme(<BookCard book={bookWithoutAuthor} />);
        const link = screen.getByRole('link', { name: /find on amazon/i });
        expect(link).toHaveAttribute(
            'href',
            'https://www.amazon.co.uk/s?k=The%20Great%20Gatsby&i=stripbooks',
        );
    });

    it('does not render meta when year and edition count are absent', () => {
        const minimal: OpenLibraryDoc = { key: '/works/OL1W', title: 'Minimal Book' };
        renderWithTheme(<BookCard book={minimal} />);
        expect(screen.queryByText(/ed\./)).not.toBeInTheDocument();
    });
});
