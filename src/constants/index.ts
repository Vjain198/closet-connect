// API Configuration
export const API_CONFIG = {
  BASE_URL: 'https://closet-recruiting-api.azurewebsites.net/api',
  ENDPOINTS: {
    DATA: '/data',
  },
} as const;

// UI Text Content
export const UI_TEXT = {
  // Header
  BRAND_NAME: 'CONECT',

  // Search
  SEARCH_PLACEHOLDER: "Find the items you're looking for",

  // Filters
  FILTERS: {
    SECTION_TITLE: 'Contents Filter',
    PRICING_OPTION_LABEL: 'Pricing Option',
    PAID_LABEL: 'Paid',
    FREE_LABEL: 'Free',
    VIEW_ONLY_LABEL: 'View Only',
    RESET_BUTTON: 'RESET',
  },

  // Content List
  CONTENT_LIST: {
    SECTION_TITLE: 'Contents List',
    SECTION_ICON: '●',
  },

  // No Results
  NO_RESULTS: {
    ICON: '🔍',
    TITLE: 'No items found matching your criteria',
    SUBTITLE: 'Try adjusting your search or filters',
  },

  // Loading
  LOADING: {
    SKELETON_COUNT: 8,
  },

  // Search Icon SVG Path
  SEARCH_ICON_PATH: 'M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z',
} as const;

// Animation & Transition Values
export const ANIMATION = {
  DURATION: {
    FAST: '150ms',
    BASE: '200ms',
    SLOW: '300ms',
  },
  EASING: {
    LINEAR: 'linear',
    IN: 'cubic-bezier(0.4, 0, 1, 1)',
    OUT: 'cubic-bezier(0, 0, 0.2, 1)',
    IN_OUT: 'cubic-bezier(0.4, 0, 0.2, 1)',
  },
} as const;

// Layout & Spacing (for programmatic use)
export const LAYOUT = {
  CONTAINER: {
    MAX_WIDTH: '1200px',
  },
  GRID: {
    MIN_ITEM_WIDTH: '250px',
    GAP: '16px',
  },
  ASPECT_RATIO: {
    CARD: '3 / 4',
  },
} as const;

// Sorting Options
export const SORT_OPTIONS = {
  NAME: 'name',
  PRICE_HIGH: 'price-high',
  PRICE_LOW: 'price-low',
} as const;

export const SORT_LABELS = {
  [SORT_OPTIONS.NAME]: 'Item Name (Default)',
  [SORT_OPTIONS.PRICE_HIGH]: 'Higher Price',
  [SORT_OPTIONS.PRICE_LOW]: 'Lower Price',
} as const;
