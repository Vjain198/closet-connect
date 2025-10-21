import { useState, useEffect, useRef } from "react";
import { useDispatch, useSelector } from "react-redux";
import styled from "styled-components";
import { setPriceRange } from "../store/contentSlice";
import { RootState } from "../store";

const SliderContainer = styled.div<{ isVisible: boolean }>`
  margin-bottom: 16px;
  opacity: ${({ isVisible }) => (isVisible ? 1 : 0)};
  max-height: ${({ isVisible }) => (isVisible ? "200px" : "0px")};
  overflow: hidden;
  transition: all 0.3s ease;
`;

const SliderLabel = styled.label`
  display: block;
  color: #9ca3af;
  font-size: 0.875rem;
  margin-bottom: 12px;
`;

const SliderWrapper = styled.div`
  position: relative;
  height: 40px;
  margin-bottom: 16px;
`;

const SliderTrack = styled.div`
  position: absolute;
  top: 50%;
  left: 0;
  right: 0;
  height: 4px;
  background-color: #374151;
  border-radius: 2px;
  transform: translateY(-50%);
`;

const SliderRange = styled.div<{ left: number; width: number }>`
  position: absolute;
  top: 50%;
  left: ${({ left }) => left}%;
  width: ${({ width }) => width}%;
  height: 4px;
  background-color: #22c55e;
  border-radius: 2px;
  transform: translateY(-50%);
`;

const SliderHandle = styled.div<{ position: number }>`
  position: absolute;
  top: 50%;
  left: ${({ position }) => position}%;
  width: 20px;
  height: 20px;
  background-color: #22c55e;
  border-radius: 50%;
  cursor: pointer;
  transform: translate(-50%, -50%);
  box-shadow: 0 2px 6px rgba(0, 0, 0, 0.3);

  &:hover {
    background-color: #16a34a;
    transform: translate(-50%, -50%) scale(1.1);
  }

  &::before {
    content: "";
    position: absolute;
    top: 50%;
    left: 50%;
    width: 8px;
    height: 8px;
    background-color: #fff;
    border-radius: 50%;
    transform: translate(-50%, -50%);
  }
`;

const SliderValues = styled.div`
  display: flex;
  justify-content: space-between;
  color: #d1d5db;
  font-size: 0.875rem;
`;

const SliderValue = styled.span`
  font-weight: 600;
`;

interface PriceRangeSliderProps {
  min?: number;
  max?: number;
  step?: number;
}

export default function PriceRangeSlider({
  min = 0,
  max = 999,
  step = 1
}: PriceRangeSliderProps) {
  const dispatch = useDispatch();
  const { filters, priceRange } = useSelector((state: RootState) => state.content);

  const [isDragging, setIsDragging] = useState<"min" | "max" | null>(null);
  const sliderRef = useRef<HTMLDivElement>(null);

  const isVisible = filters.paid; // Only show when Paid filter is selected

  useEffect(() => {
    if (!isVisible) {
      // Reset to default range when not visible
      dispatch(setPriceRange({ min, max }));
    }
  }, [isVisible, min, max, dispatch]);

  const getPosition = (value: number) => {
    return ((value - min) / (max - min)) * 100;
  };

  const getValue = (position: number) => {
    const percentage = position / 100;
    const value = min + percentage * (max - min);
    return Math.round(value / step) * step;
  };

  const handleMouseDown = (handle: "min" | "max") => (e: React.MouseEvent) => {
    setIsDragging(handle);
    e.preventDefault();
  };

  const handleMouseMove = (e: MouseEvent) => {
    if (!isDragging || !sliderRef.current) return;

    const rect = sliderRef.current.getBoundingClientRect();
    const position = Math.max(0, Math.min(100, ((e.clientX - rect.left) / rect.width) * 100));

    let newMin = priceRange.min;
    let newMax = priceRange.max;

    if (isDragging === "min") {
      newMin = getValue(position);
      if (newMin >= priceRange.max) {
        newMin = priceRange.max - step;
      }
    } else if (isDragging === "max") {
      newMax = getValue(position);
      if (newMax <= priceRange.min) {
        newMax = priceRange.min + step;
      }
    }

    dispatch(setPriceRange({ min: newMin, max: newMax }));
  };

  const handleMouseUp = () => {
    setIsDragging(null);
  };

  useEffect(() => {
    if (isDragging) {
      document.addEventListener("mousemove", handleMouseMove);
      document.addEventListener("mouseup", handleMouseUp);

      return () => {
        document.removeEventListener("mousemove", handleMouseMove);
        document.removeEventListener("mouseup", handleMouseUp);
      };
    }
  }, [isDragging, priceRange]);

  if (!isVisible) return null;

  const minPosition = getPosition(priceRange.min);
  const maxPosition = getPosition(priceRange.max);
  const rangeWidth = maxPosition - minPosition;

  return (
    <SliderContainer isVisible={isVisible}>
      <SliderLabel>Price Range: ${priceRange.min} - ${priceRange.max}</SliderLabel>

      <SliderWrapper ref={sliderRef}>
        <SliderTrack />
        <SliderRange left={minPosition} width={rangeWidth} />

        <SliderHandle
          position={minPosition}
          onMouseDown={handleMouseDown("min")}
        />

        <SliderHandle
          position={maxPosition}
          onMouseDown={handleMouseDown("max")}
        />
      </SliderWrapper>

      <SliderValues>
        <SliderValue>${priceRange.min}</SliderValue>
        <SliderValue>${priceRange.max}</SliderValue>
      </SliderValues>
    </SliderContainer>
  );
}
