import styled from 'styled-components';

export const HeaderBar = styled.header`
  position: sticky;
  top: 0;
  z-index: 10;
  display: flex;
  align-items: center;
  justify-content: space-between;
  height: ${({ theme }) => theme.headerHeight};
  padding: 0 24px;
  background: ${({ theme }) => theme.colors.header};
  border-bottom: 1px solid ${({ theme }) => theme.colors.headerBorder};
  box-shadow: ${({ theme }) => theme.shadows.sm};
`;

export const Logo = styled.h1`
  font-size: 1.15rem;
  font-weight: 700;
  color: ${({ theme }) => theme.colors.text};
  letter-spacing: -0.3px;
  white-space: nowrap;

  span {
    color: ${({ theme }) => theme.colors.primary};
  }
`;