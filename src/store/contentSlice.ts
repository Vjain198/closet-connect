import { createSlice, PayloadAction } from "@reduxjs/toolkit";
import { Content } from "../types/content";

interface FilterState {
  paid: boolean;
  free: boolean;
  viewOnly: boolean;
}

interface PriceRange {
  min: number;
  max: number;
}

interface ContentState {
  items: Content[];
  filters: FilterState;
  searchKeyword: string;
  sortOption: string;
  priceRange: PriceRange;
}

const initialState: ContentState = {
  items: [],
  filters: { paid: false, free: false, viewOnly: false },
  searchKeyword: "",
  sortOption: "name",
  priceRange: { min: 0, max: 999 },
};

const contentSlice = createSlice({
  name: "content",
  initialState,
  reducers: {
    setItems: (s, a: PayloadAction<Content[]>) => { s.items = a.payload; },
    toggleFilter: (s, a: PayloadAction<keyof FilterState>) => { s.filters[a.payload] = !s.filters[a.payload]; },
    setFilters: (s, a: PayloadAction<FilterState>) => { s.filters = a.payload; },
    resetFilters: s => { s.filters = { paid: false, free: false, viewOnly: false }; s.searchKeyword = ""; },
    setSearchKeyword: (s, a: PayloadAction<string>) => { s.searchKeyword = a.payload; },
    setSortOption: (s, a: PayloadAction<string>) => { s.sortOption = a.payload; },
    setPriceRange: (s, a: PayloadAction<PriceRange>) => { s.priceRange = a.payload; },
  },
});

export const { setItems, toggleFilter, setFilters, resetFilters, setSearchKeyword, setSortOption, setPriceRange } = contentSlice.actions;
export default contentSlice.reducer;
