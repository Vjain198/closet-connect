import styled, { keyframes } from "styled-components";

const pulse = keyframes`
  0%, 100% {
    opacity: 1;
  }
  50% {
    opacity: 0.5;
  }
`;

const SkeletonCard = styled.div`
  background-color: #000;
  border-radius: 8px;
  overflow: hidden;
  animation: ${pulse} 2s cubic-bezier(0.4, 0, 0.6, 1) infinite;
`;

const SkeletonImage = styled.div`
  aspect-ratio: 3 / 4;
  background-color: #374151;
`;

export default function SkeletonLoader() {
  return (
    <SkeletonCard>
      <SkeletonImage />
    </SkeletonCard>
  );
}
