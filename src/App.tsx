import React from 'react';
import { HeaderBar, Logo } from './styles';
import { SearchBar } from './components/SearchBar/SearchBar';
import { useAppSelector } from './hooks/useAppStore';
import { useSearchBooksQuery } from './store/booksApi';
import { useDebounce } from './hooks/useDebounce';

const DEBOUNCE_MS = 350;
const MIN_QUERY_LENGTH = 3;

const App: React.FC = () => {
  const query = useAppSelector((s) => s.search.query);
  const debouncedQuery = useDebounce(query.trim(), DEBOUNCE_MS);

  const { data, isLoading, isFetching, isError } = useSearchBooksQuery(debouncedQuery, {
    skip: debouncedQuery.length < MIN_QUERY_LENGTH,
  });

  const shouldShowResults = debouncedQuery.length >= MIN_QUERY_LENGTH;

  return (
    <HeaderBar>
      <Logo>
        📚 Book<span>Search</span>
      </Logo>
      <SearchBar
        data={shouldShowResults ? data : undefined}
        isSearchLoading={isLoading}
        isFetching={isFetching}
        isError={isError}
        hasQuery={shouldShowResults}
      />
    </HeaderBar>
  );
};

export default App;
