import styled, { keyframes } from 'styled-components';

const slideDown = keyframes`
  from { opacity: 0; transform: translateY(-4px); }
  to { opacity: 1; transform: translateY(0); }
`;

export const Wrapper = styled.div`

  position: relative;
  width: 320px;

  @media (max-width: 600px) {
    width: 200px;
  }
`;

export const InputContainer = styled.div<{ $isFocused: boolean }>`
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 7px 12px;
  background: ${({ theme }) => theme.colors.bg};
  border: 1px solid
    ${({ $isFocused, theme }) =>
      $isFocused ? theme.colors.borderFocus : theme.colors.border};
  border-radius: ${({ theme }) => theme.radii.lg};
  box-shadow: ${({ $isFocused, theme }) =>
    $isFocused ? theme.shadows.glow : 'none'};
  transition: border-color ${({ theme }) => theme.transitions.normal},
    box-shadow ${({ theme }) => theme.transitions.normal};

  &:hover {
    border-color: ${({ $isFocused, theme }) =>
      $isFocused ? theme.colors.borderFocus : theme.colors.textMuted};
  }
`;

export const SearchIcon = styled.svg`
  width: 16px;
  height: 16px;
  flex-shrink: 0;
  color: ${({ theme }) => theme.colors.textMuted};
`;

export const Input = styled.input`
  flex: 1;
  background: none;
  border: none;
  outline: none;
  font-size: 0.875rem;
  color: ${({ theme }) => theme.colors.text};
  min-width: 0;

  &::placeholder {
    color: ${({ theme }) => theme.colors.textMuted};
  }
`;

export const ClearButton = styled.button`
  display: flex;
  align-items: center;
  justify-content: center;
  width: 22px;
  height: 22px;
  border: none;
  border-radius: 50%;
  background: ${({ theme }) => theme.colors.border};
  color: ${({ theme }) => theme.colors.textSecondary};
  cursor: pointer;
  transition: all ${({ theme }) => theme.transitions.fast};
  flex-shrink: 0;

  &:hover {
    background: ${({ theme }) => theme.colors.textMuted};
    color: ${({ theme }) => theme.colors.surface};
  }

  &:active {
    transform: scale(0.9);
  }
`;

export const DropdownPanel = styled.div`
  position: absolute;
  top: calc(100% + 6px);
  right: 0;
  width: 420px;
  max-height: 400px;
  overflow-y: auto;
  background: ${({ theme }) => theme.colors.surface};
  border: 1px solid ${({ theme }) => theme.colors.border};
  border-radius: ${({ theme }) => theme.radii.md};
  box-shadow: ${({ theme }) => theme.shadows.lg};
  animation: ${slideDown} 0.18s ease;
  z-index: 100;

  @media (max-width: 600px) {
    width: 300px;
    right: -40px;
  }
`;

export const DropdownHeader = styled.div`
  position: sticky;
  top: 0;
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 8px 14px;
  background: ${({ theme }) => theme.colors.surface};
  border-bottom: 1px solid ${({ theme }) => theme.colors.border};
  z-index: 1;
`;

export const ResultCount = styled.span`
  font-size: 0.75rem;
  color: ${({ theme }) => theme.colors.textMuted};
  font-weight: 500;
`;
