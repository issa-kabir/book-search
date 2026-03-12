import { useCallback, useRef, useState, FC, ChangeEvent, useEffect, KeyboardEvent } from 'react';
import { useAppDispatch, useAppSelector } from '../../hooks/useAppStore';
import { SearchResults } from '../SearchResults/SearchResults';
import type { OpenLibrarySearchResponse } from '../../types';
import { Wrapper, InputContainer, SearchIcon, ClearButton, Input, DropdownPanel, DropdownHeader, ResultCount } from './styles';
import { setQuery } from '../../store/searchSlice';

interface SearchBarProps {
  data?: OpenLibrarySearchResponse;
  isSearchLoading: boolean;
  isFetching: boolean;
  isError: boolean;
  hasQuery: boolean;
}

export const SearchBar: FC<SearchBarProps> = ({
  data,
  isSearchLoading,
  isFetching,
  isError,
  hasQuery,
}) => {
  const [isFocused, setIsFocused] = useState(false);
  const [isOpen, setIsOpen] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);
  const wrapperRef = useRef<HTMLDivElement>(null);
  const dispatch = useAppDispatch();
  const query = useAppSelector((s) => s.search.query);
  const shouldShowDropdown = isOpen && hasQuery;

  useEffect(() => {
    inputRef.current?.focus();
  }, []);

  // Close on click outside
  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (wrapperRef.current && !wrapperRef.current.contains(e.target as Node)) {
        setIsOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  // Close on Escape
  const handleKeyDown = useCallback((e: KeyboardEvent) => {
    if (e.key === 'Escape') {
      setIsOpen(false);
      inputRef.current?.blur();
    }
  }, []);

  const handleChange = useCallback((e: ChangeEvent<HTMLInputElement>) => {
    dispatch(setQuery(e.target.value));
    setIsOpen(true);
  },
    [dispatch],
  );

  const handleClear = useCallback(() => {
    dispatch(setQuery(''));
    setIsOpen(false);
    inputRef.current?.focus();
  }, [dispatch]);

  const handleFocus = useCallback(() => {
    setIsFocused(true);
    if (hasQuery) setIsOpen(true);
  }, [hasQuery]);

  return (
    <Wrapper ref={wrapperRef}>
      <InputContainer $isFocused={isFocused}>
        <SearchIcon
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <circle cx="11" cy="11" r="8" />
          <line x1="21" y1="21" x2="16.65" y2="16.65" />
        </SearchIcon>
        <Input
          ref={inputRef}
          type="text"
          placeholder="Search books, authors, subjects…"
          value={query}
          onChange={handleChange}
          onFocus={handleFocus}
          onBlur={() => setIsFocused(false)}
          onKeyDown={handleKeyDown}
          autoFocus
        />
        {query && (
          <ClearButton onClick={handleClear} aria-label="Clear search">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round">
              <line x1="18" y1="6" x2="6" y2="18" />
              <line x1="6" y1="6" x2="18" y2="18" />
            </svg>
          </ClearButton>
        )}
      </InputContainer>
      {shouldShowDropdown && (
        <DropdownPanel role="listbox">
          {data?.numFound !== undefined && !isSearchLoading && (
            <DropdownHeader>
              <ResultCount>
                {data.numFound.toLocaleString()} results
              </ResultCount>
              {isFetching && <ResultCount>Updating…</ResultCount>}
            </DropdownHeader>
          )}
          <SearchResults
            data={data}
            isLoading={isSearchLoading}
            isFetching={isFetching}
            isError={isError}
            hasQuery={hasQuery}
          />
        </DropdownPanel>
      )}
    </Wrapper>
  );
};