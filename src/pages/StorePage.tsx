import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useSearchParams } from "react-router-dom";
import axios from "axios";
import styled from "styled-components";
import {
  setItems,
  setSearchKeyword,
  toggleFilter,
  setFilters,
} from "../store/contentSlice";
import { filterContent } from "../utils/filterUtils";
import { RootState } from "../store";
import { Content } from "../types/content";
import ContentCard from "../components/ContentCard";
import SearchBar from "../components/SearchBar";
import FilterBar from "../components/FilterBar";
import SkeletonLoader from "../components/SkeletonLoader";
import { API_CONFIG, UI_TEXT, LAYOUT } from "../constants";

const PageContainer = styled.div`
  min-height: 100vh;
  background-color: #000;
`;

const Header = styled.header`
  background-color: #000;
  border-bottom: 1px solid #374151;
  padding: 10px 0;
`;

const HeaderContent = styled.div`
  max-width: ${LAYOUT.CONTAINER.MAX_WIDTH};
  margin: 0 auto;
  padding: 0 24px;
`;

const HeaderTitle = styled.h1`
  font-size: 2rem;
  font-weight: bold;
  color: #00ffff;
`;

const MainContent = styled.div`
  max-width: ${LAYOUT.CONTAINER.MAX_WIDTH};
  margin: 0 auto;
  padding: 0 24px 32px 24px;
`;

const Section = styled.div`
  margin-top: 32px;
`;

const SectionTitle = styled.h2`
  color: #4ade80;
  font-size: 1rem;
  font-weight: normal;
  margin-bottom: 16px;
  display: flex;
  align-items: center;
  gap: 8px;
`;

const SectionTitleDot = styled.span`
  color: #22c55e;
`;

const Grid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(${LAYOUT.GRID.MIN_ITEM_WIDTH}, 1fr));
  gap: ${LAYOUT.GRID.GAP};
`;

const LoadingGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(${LAYOUT.GRID.MIN_ITEM_WIDTH}, 1fr));
  gap: ${LAYOUT.GRID.GAP};
  margin-top: 16px;
`;

const NoResults = styled.div`
  text-align: center;
  padding: 48px 0;
`;

const NoResultsIcon = styled.div`
  color: #9ca3af;
  font-size: 1.125rem;
  margin-bottom: 8px;
`;

const NoResultsTitle = styled.p`
  color: #9ca3af;
  font-size: 1rem;
`;

const NoResultsSubtitle = styled.p`
  color: #6b7280;
  font-size: 0.875rem;
  margin-top: 4px;
`;

export default function StorePage() {
  const dispatch = useDispatch();
  const { items, filters, searchKeyword, sortOption, priceRange } = useSelector(
    (state: RootState) => state.content
  );
  const [searchParams, setSearchParams] = useSearchParams();

  const [loading, setLoading] = useState(false);
  const [displayedItems, setDisplayedItems] = useState<Content[]>([]);

  // CLO-SET API endpoint
  const API_URL = `${API_CONFIG.BASE_URL}${API_CONFIG.ENDPOINTS.DATA}`;

  // Fetch data function
  const fetchData = async () => {
    if (loading) return;

    setLoading(true);
    try {
      const response = await axios.get(API_URL);

      // API response already matches Content interface structure
      const newItems: Content[] = response.data;

      dispatch(setItems(newItems));
    } catch (error) {
      console.error("Error fetching data:", error);
    } finally {
      setLoading(false);
    }
  };

  // Initialize state from URL on mount
  useEffect(() => {
    const search = searchParams.get("search") || "";
    const paid = searchParams.get("paid") === "true";
    const free = searchParams.get("free") === "true";
    const viewOnly = searchParams.get("viewOnly") === "true";

    // Set search keyword if present in URL
    if (search) {
      dispatch(setSearchKeyword(search));
    }

    // Set all filters at once from URL parameters
    dispatch(setFilters({ paid, free, viewOnly }));
  }, []);

  // Initial data fetch
  useEffect(() => {
    fetchData();
  }, []);

  // Sync URL with Redux state changes
  useEffect(() => {
    const params = new URLSearchParams();

    if (searchKeyword) {
      params.set("search", searchKeyword);
    }
    if (filters.paid) {
      params.set("paid", "true");
    }
    if (filters.free) {
      params.set("free", "true");
    }
    if (filters.viewOnly) {
      params.set("viewOnly", "true");
    }

    setSearchParams(params, { replace: true });
  }, [filters, searchKeyword, setSearchParams]);

  // Filter and display items when items, filters, or search changes
  useEffect(() => {
    const filtered = filterContent(items, filters, searchKeyword, sortOption, priceRange);
    setDisplayedItems(filtered);
  }, [items, filters, searchKeyword, sortOption, priceRange]);

  return (
    <PageContainer>
      <Header>
        <HeaderContent>
          <HeaderTitle>CONECT</HeaderTitle>
        </HeaderContent>
      </Header>

      <MainContent>
        <SearchBar />
        <FilterBar />

        <Section>
          <SectionTitle>
            <SectionTitleDot>{UI_TEXT.CONTENT_LIST.SECTION_ICON}</SectionTitleDot>
            {UI_TEXT.CONTENT_LIST.SECTION_TITLE}
          </SectionTitle>

          <Grid>
            {displayedItems.map((item) => (
              <ContentCard key={item.id} item={item} />
            ))}
          </Grid>

          {!loading && displayedItems.length === 0 && items.length > 0 && (
            <NoResults>
              <NoResultsIcon>{UI_TEXT.NO_RESULTS.ICON}</NoResultsIcon>
              <NoResultsTitle>
                {UI_TEXT.NO_RESULTS.TITLE}
              </NoResultsTitle>
              <NoResultsSubtitle>
                {UI_TEXT.NO_RESULTS.SUBTITLE}
              </NoResultsSubtitle>
            </NoResults>
          )}

          {loading && (
            <LoadingGrid>
              {Array.from({ length: UI_TEXT.LOADING.SKELETON_COUNT }).map((_, index) => (
                <SkeletonLoader key={index} />
              ))}
            </LoadingGrid>
          )}
        </Section>
      </MainContent>
    </PageContainer>
  );
}
