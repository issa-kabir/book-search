import { describe, it, expect } from 'vitest';
import reducer, { setQuery, setDebouncedQuery } from './searchSlice';

const initialState = { query: '', debouncedQuery: '' };

describe('searchSlice', () => {
  describe('initial state', () => {
    it('returns the initial state when called with undefined', () => {
      expect(reducer(undefined, { type: '@@INIT' })).toEqual(initialState);
    });
  });

  describe('setQuery', () => {
    it('sets the query', () => {
      const state = reducer(initialState, setQuery('gatsby'));
      expect(state.query).toBe('gatsby');
    });

    it('clears the query when dispatched with an empty string', () => {
      const state = reducer({ query: 'gatsby', debouncedQuery: '' }, setQuery(''));
      expect(state.query).toBe('');
    });

    it('does not affect debouncedQuery', () => {
      const state = reducer({ query: '', debouncedQuery: 'old' }, setQuery('new'));
      expect(state.debouncedQuery).toBe('old');
    });
  });

  describe('setDebouncedQuery', () => {
    it('sets the debouncedQuery', () => {
      const state = reducer(initialState, setDebouncedQuery('orwell'));
      expect(state.debouncedQuery).toBe('orwell');
    });

    it('clears the debouncedQuery when dispatched with an empty string', () => {
      const state = reducer({ query: '', debouncedQuery: 'orwell' }, setDebouncedQuery(''));
      expect(state.debouncedQuery).toBe('');
    });

    it('does not affect query', () => {
      const state = reducer({ query: 'typed', debouncedQuery: '' }, setDebouncedQuery('debounced'));
      expect(state.query).toBe('typed');
    });
  });

  describe('action creators', () => {
    it('setQuery produces the correct action', () => {
      expect(setQuery('hello')).toEqual({ type: 'search/setQuery', payload: 'hello' });
    });

    it('setDebouncedQuery produces the correct action', () => {
      expect(setDebouncedQuery('world')).toEqual({ type: 'search/setDebouncedQuery', payload: 'world' });
    });
  });
});
