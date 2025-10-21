import { useDispatch, useSelector } from "react-redux";
import styled from "styled-components";
import { toggleFilter, resetFilters, setSortOption } from "../store/contentSlice";
import { RootState } from "../store";
import { UI_TEXT, SORT_OPTIONS, SORT_LABELS } from "../constants";
import PriceRangeSlider from "./PriceRangeSlider";

const FilterSection = styled.div`
  margin-bottom: 24px;
`;

const FilterTitle = styled.h3`
  color: #4ade80;
  font-size: 1rem;
  font-weight: normal;
  margin-bottom: 12px;
  display: flex;
  align-items: center;
  gap: 8px;
`;

const FilterTitleDot = styled.span`
  color: #22c55e;
`;

const FilterContainer = styled.div`
  border: 1px solid rgba(34, 197, 94, 0.3);
  border-radius: 8px;
  padding: 16px;
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 16px;
`;

const FilterOptions = styled.div`
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 16px;
`;

const FilterLabelText = styled.span`
  color: #9ca3af;
  font-size: 0.875rem;
`;

const FilterLabel = styled.label`
  display: flex;
  align-items: center;
  gap: 8px;
  cursor: pointer;
`;

const FilterCheckbox = styled.input`
  width: 16px;
  height: 16px;
  background-color: #374151;
  border: 1px solid #4b5563;
  border-radius: 2px;
  appearance: none;
  cursor: pointer;

  &:checked {
    background-color: #22c55e;
    border-color: #22c55e;
    position: relative;
  }

  &:checked::after {
    content: "✓";
    position: absolute;
    top: 50%;
    left: 50%;
    transform: translate(-50%, -50%);
    color: white;
    font-size: 12px;
    font-weight: bold;
  }

  &:focus {
    outline: 2px solid #22c55e;
    outline-offset: 2px;
  }
`;

const FilterText = styled.span`
  color: #d1d5db;
  font-size: 0.875rem;
`;

const ResetButton = styled.button`
  padding: 4px 16px;
  color: #9ca3af;
  font-size: 0.875rem;
  background: none;
  border: none;
  cursor: pointer;
  transition: color 0.2s;

  &:hover {
    color: #fff;
  }
`;

const SortSection = styled.div`
  margin-bottom: 16px;
`;

const SortLabel = styled.label`
  display: block;
  color: #9ca3af;
  font-size: 0.875rem;
  margin-bottom: 8px;
`;

const SortSelect = styled.select`
  width: 100%;
  padding: 8px 12px;
  background-color: #374151;
  color: #d1d5db;
  border: 1px solid #4b5563;
  border-radius: 4px;
  outline: none;

  &:focus {
    border-color: #22c55e;
    outline: 2px solid #22c55e;
    outline-offset: -2px;
  }

  option {
    background-color: #374151;
    color: #d1d5db;
  }
`;

export default function FilterBar() {
  const dispatch = useDispatch();
  const { filters, sortOption } = useSelector((state: RootState) => state.content);

  return (
    <div>
      <FilterSection>
        <FilterTitle>
          <FilterTitleDot>{UI_TEXT.CONTENT_LIST.SECTION_ICON}</FilterTitleDot>
          {UI_TEXT.FILTERS.SECTION_TITLE}
        </FilterTitle>

        <FilterContainer>
          <FilterOptions>
            <FilterLabelText>{UI_TEXT.FILTERS.PRICING_OPTION_LABEL}</FilterLabelText>

            <FilterLabel>
              <FilterCheckbox
                type="checkbox"
                checked={filters.paid}
                onChange={() => dispatch(toggleFilter("paid"))}
              />
              <FilterText>{UI_TEXT.FILTERS.PAID_LABEL}</FilterText>
            </FilterLabel>

            <FilterLabel>
              <FilterCheckbox
                type="checkbox"
                checked={filters.free}
                onChange={() => dispatch(toggleFilter("free"))}
              />
              <FilterText>{UI_TEXT.FILTERS.FREE_LABEL}</FilterText>
            </FilterLabel>

            <FilterLabel>
              <FilterCheckbox
                type="checkbox"
                checked={filters.viewOnly}
                onChange={() => dispatch(toggleFilter("viewOnly"))}
              />
              <FilterText>{UI_TEXT.FILTERS.VIEW_ONLY_LABEL}</FilterText>
            </FilterLabel>
          </FilterOptions>

          <ResetButton onClick={() => dispatch(resetFilters())}>
            {UI_TEXT.FILTERS.RESET_BUTTON}
          </ResetButton>
        </FilterContainer>
      </FilterSection>

      <SortSection>
        <SortLabel htmlFor="sort-select">Sort by:</SortLabel>
        <SortSelect
          id="sort-select"
          value={sortOption}
          onChange={(e) => dispatch(setSortOption(e.target.value))}
        >
          {Object.entries(SORT_LABELS).map(([value, label]) => (
            <option key={value} value={value}>
              {label}
            </option>
          ))}
        </SortSelect>
      </SortSection>

      <PriceRangeSlider />
    </div>
  );
}
