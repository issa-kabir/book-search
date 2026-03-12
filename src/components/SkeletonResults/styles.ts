import styled, { keyframes } from 'styled-components';

const shimmer = keyframes`
  0% { background-position: -400px 0; }
  100% { background-position: 400px 0; }
`;

export const Wrapper = styled.div`
  display: flex;
  flex-direction: column;
`;

export const Row = styled.div`
  display: flex;
  gap: 12px;
  padding: 10px 14px;

  & + & {
    border-top: 1px solid ${({ theme }) => theme.colors.border};
  }
`;

const sharedShimmer = `
  background-size: 800px 100%;
`;

export const Cover = styled.div`
  width: 40px;
  height: 56px;
  flex-shrink: 0;
  border-radius: 4px;
  background: linear-gradient(
    90deg,
    ${({ theme }) => theme.colors.skeleton} 25%,
    ${({ theme }) => theme.colors.skeletonShine} 50%,
    ${({ theme }) => theme.colors.skeleton} 75%
  );
  ${sharedShimmer}
  animation: ${shimmer} 1.5s ease-in-out infinite;
`;

export const Lines = styled.div`
  flex: 1;
  display: flex;
  flex-direction: column;
  gap: 8px;
  justify-content: center;
`;

export const Line = styled.div<{ $width: string; $delay: number }>`
  height: 10px;
  width: ${({ $width }) => $width};
  border-radius: 4px;
  background: linear-gradient(
    90deg,
    ${({ theme }) => theme.colors.skeleton} 25%,
    ${({ theme }) => theme.colors.skeletonShine} 50%,
    ${({ theme }) => theme.colors.skeleton} 75%
  );
  ${sharedShimmer}
  animation: ${shimmer} 1.5s ease-in-out infinite;
  animation-delay: ${({ $delay }) => $delay}s;
`;