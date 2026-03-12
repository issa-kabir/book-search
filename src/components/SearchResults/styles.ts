import styled from 'styled-components';

export const FetchingOverlay = styled.div<{ $isFetching: boolean }>`
  opacity: ${({ $isFetching }) => ($isFetching ? 0.55 : 1)};
  transition: opacity 0.2s ease;
`;

export const Divider = styled.hr`
  border: none;
  height: 1px;
  margin: 0;
  background: ${({ theme }) => theme.colors.border};
`;

export const EmptyState = styled.div`
  text-align: center;
  padding: 24px 16px;
  color: ${({ theme }) => theme.colors.textMuted};
`;

export const EmptyIcon = styled.div`
  font-size: 1.5rem;
  margin-bottom: 6px;
`;

export const EmptyText = styled.p`
  font-size: 0.82rem;
  font-weight: 500;
  color: ${({ theme }) => theme.colors.textSecondary};
`;

export const ErrorBox = styled.div`
  text-align: center;
  padding: 16px;
  color: ${({ theme }) => theme.colors.error};
  font-size: 0.82rem;
`;