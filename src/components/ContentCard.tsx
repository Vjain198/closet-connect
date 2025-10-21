import { Content } from "../types/content";
import styled from "styled-components";

const CardContainer = styled.div`
  position: relative;
  background-color: #000;
  border-radius: 8px;
  overflow: hidden;
  cursor: pointer;
  transition: all 0.2s;

  &:hover {
    outline: 2px solid #22c55e;
    outline-offset: -2px;
  }
`;

const CardImageContainer = styled.div`
  position: relative;
  aspect-ratio: 3 / 4;
`;

const CardImage = styled.img`
  width: 100%;
  height: 100%;
  object-fit: cover;
`;

const CardOverlay = styled.div`
  position: absolute;
  inset: 0;
  background-color: rgba(0, 0, 0, 0.4);
  opacity: 0;
  transition: opacity 0.2s;

  ${CardContainer}:hover & {
    opacity: 1;
  }
`;

const CardInfo = styled.div`
  position: absolute;
  bottom: 0;
  left: 0;
  right: 0;
  background: linear-gradient(to top, rgba(0, 0, 0, 0.9), transparent);
  padding: 12px;
`;

const CardContent = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: flex-end;
`;

const CardTextContainer = styled.div`
  flex: 1;
  min-width: 0;
`;

const CardTitle = styled.p`
  color: #fff;
  font-size: 0.875rem;
  font-weight: normal;
  margin: 0;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
`;

const CardCreator = styled.p`
  color: #9ca3af;
  font-size: 0.75rem;
  margin: 0;
`;

const CardPrice = styled.span`
  color: #fff;
  font-size: 0.875rem;
  font-weight: 600;
  margin-left: 8px;
  white-space: nowrap;
`;

export default function ContentCard({ item }: { item: Content }) {
  const getPriceLabel = () => {
    if (item.pricingOption === 0) {
      return `$${item.price.toFixed(2)}`;
    } else if (item.pricingOption === 1) {
      return "FREE";
    } else {
      return "View Only";
    }
  };

  return (
    <CardContainer>
      <CardImageContainer>
        <CardImage
          src={item.imagePath}
          alt={item.title}
          loading="lazy"
        />

        <CardOverlay />

        <CardInfo>
          <CardContent>
            <CardTextContainer>
              <CardTitle>{item.title}</CardTitle>
              <CardCreator>{item.creator}</CardCreator>
            </CardTextContainer>
            <CardPrice>{getPriceLabel()}</CardPrice>
          </CardContent>
        </CardInfo>
      </CardImageContainer>
    </CardContainer>
  );
}
