import { useDispatch, useSelector } from "react-redux";
import styled from "styled-components";
import { setSearchKeyword } from "../store/contentSlice";
import { RootState } from "../store";
import { UI_TEXT } from "../constants";

const SearchContainer = styled.div`
  width: 100%;
  margin: 24px 0;
`;

const SearchInputContainer = styled.div`
  position: relative;
`;

const SearchIcon = styled.svg`
  position: absolute;
  right: 16px;
  top: 50%;
  transform: translateY(-50%);
  width: 20px;
  height: 20px;
  color: #6b7280;
  fill: none;
  stroke: currentColor;
`;

const SearchInput = styled.input`
  width: 100%;
  padding: 12px 16px;
  background-color: rgba(55, 65, 81, 0.5);
  color: #d1d5db;
  border: none;
  border-radius: 4px;
  outline: none;

  &::placeholder {
    color: #9ca3af;
  }

  &:focus {
    outline: 2px solid #22c55e;
    outline-offset: -2px;
  }
`;

export default function SearchBar() {
  const dispatch = useDispatch();
  const searchKeyword = useSelector(
    (state: RootState) => state.content.searchKeyword
  );

  return (
    <SearchContainer>
      <SearchInputContainer>
        <SearchInput
          type="text"
          placeholder={UI_TEXT.SEARCH_PLACEHOLDER}
          value={searchKeyword}
          onChange={(e) => dispatch(setSearchKeyword(e.target.value))}
        />
        <SearchIcon viewBox="0 0 24 24">
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d={UI_TEXT.SEARCH_ICON_PATH}
          />
        </SearchIcon>
      </SearchInputContainer>
    </SearchContainer>
  );
}
