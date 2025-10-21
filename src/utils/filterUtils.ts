import { Content } from "../types/content";

export const filterContent = (items: Content[], filters: any, keyword: string, sortOption: string, priceRange: { min: number; max: number }) => {
  let filtered = [...items];
  const active = Object.keys(filters).filter(k => filters[k]);

  if (active.length > 0) {
    filtered = filtered.filter(item => {
      if (filters.paid && item.pricingOption === 0) return true;
      if (filters.free && item.pricingOption === 1) return true;
      if (filters.viewOnly && item.pricingOption === 2) return true;
      return false;
    });
  }

  if (keyword.trim()) {
    const lower = keyword.toLowerCase();
    filtered = filtered.filter(
      i => i.creator.toLowerCase().includes(lower) || i.title.toLowerCase().includes(lower)
    );
  }

  // Apply price range filter (only for paid items)
  if (priceRange && priceRange.min >= 0 && priceRange.max <= 999) {
    filtered = filtered.filter(item => {
      // Only filter by price if it's a paid item (pricingOption === 0)
      if (item.pricingOption === 0) {
        return item.price >= priceRange.min && item.price <= priceRange.max;
      }
      return true; // Keep free and view-only items
    });
  }

  // Apply sorting
  if (sortOption) {
    filtered.sort((a, b) => {
      switch (sortOption) {
        case "name":
          return a.title.localeCompare(b.title);
        case "price-high":
          return b.price - a.price;
        case "price-low":
          return a.price - b.price;
        default:
          return 0;
      }
    });
  }

  return filtered;
};
