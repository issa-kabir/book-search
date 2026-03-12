import React from 'react';
import type { OpenLibrarySearchResponse } from '../../types';
import { SkeletonResults } from '../SkeletonResults/SkeletonResults';
import { EmptyIcon, EmptyState, EmptyText, ErrorBox, FetchingOverlay, Divider } from './styles';
import { BookCard } from '../BookCard/BookCard';

interface SearchResultsProps {
    data?: OpenLibrarySearchResponse;
    isLoading: boolean;
    isFetching: boolean;
    isError: boolean;
    hasQuery: boolean;
}

export const SearchResults: React.FC<SearchResultsProps> = ({
    data,
    isLoading,
    isFetching,
    isError,
    hasQuery,
}) => {
    if (!hasQuery) return null;

    if (isLoading || (isFetching && !data)) {
        return <SkeletonResults />;
    }

    if (isError) {
        return <ErrorBox>Something went wrong. Please try again.</ErrorBox>;
    }

    if (data && data.docs.length === 0) {
        return (
            <EmptyState>
                <EmptyIcon>🔍</EmptyIcon>
                <EmptyText>No books found</EmptyText>
            </EmptyState>
        );
    }

    return (
        <FetchingOverlay $isFetching={isFetching}>
            {data?.docs.map((book, i) => (
                <React.Fragment key={book.key}>
                    {i > 0 && <Divider />}
                    <BookCard book={book} />
                </React.Fragment>
            ))}
        </FetchingOverlay>
    );
};
