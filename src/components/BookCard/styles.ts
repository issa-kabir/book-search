import styled from 'styled-components';

export const Card = styled.div`
  display: flex;
  gap: 12px;
  padding: 10px 14px;
  text-decoration: none;
  color: inherit;
  transition: background ${({ theme }) => theme.transitions.fast};

  // &:hover {
  //   background: ${({ theme }) => theme.colors.surfaceHover};
  // }

  // &:active {
  //   background: ${({ theme }) => theme.colors.surfaceActive};
  // }
`;

export const CoverWrapper = styled.div`
  flex-shrink: 0;
  width: 40px;
  height: 56px;
  border-radius: 4px;
  overflow: hidden;
  background: ${({ theme }) => theme.colors.skeleton};
  display: flex;
  align-items: center;
  justify-content: center;
`;

export const CoverImage = styled.img`
  width: 100%;
  height: 100%;
  object-fit: cover;
`;

export const NoCover = styled.div`
  font-size: 1rem;
  color: ${({ theme }) => theme.colors.textMuted};
  user-select: none;
`;

export const Info = styled.div`
  flex: 1;
  display: flex;
  flex-direction: column;
  gap: 2px;
  min-width: 0;
  justify-content: center;
`;

export const Title = styled.h3`
  font-size: 0.82rem;
  font-weight: 600;
  color: ${({ theme }) => theme.colors.text};
  line-height: 1.3;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
`;

export const Author = styled.p`
  font-size: 0.75rem;
  color: ${({ theme }) => theme.colors.textSecondary};
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
`;

export const Meta = styled.p`
  font-size: 0.7rem;
  color: ${({ theme }) => theme.colors.textMuted};
`;

export const AmazonLink = styled.a`
  display: inline-flex;
  align-items: center;
  gap: 6px;
  margin-top: auto;
  padding: 6px 14px;
  font-size: 0.8rem;
  font-weight: 600;
  color: #111;
  background: ${({ theme }) => theme.colors.amazonOrange};
  border-radius: ${({ theme }) => theme.radii.sm};
  align-self: flex-start;
  transition: background 0.15s ease;

  &:hover {
    background: ${({ theme }) => theme.colors.amazonOrangeHover};
  }
`;