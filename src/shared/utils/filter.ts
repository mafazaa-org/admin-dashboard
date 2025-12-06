/**
 * Filters an array of items based on a filter function
 */
export function filterData<T>(
  data: T[],
  query: string,
  filterFn: (item: T, query: string) => boolean
): T[] {
  if (!query.trim()) {
    return data;
  }
  return data.filter((item) => filterFn(item, query));
}

/**
 * Case-insensitive string search filter for multiple fields
 */
export function searchFilter<T extends Record<string, unknown>>(
  item: T,
  query: string,
  fields: (keyof T)[]
): boolean {
  const searchQuery = query.toLowerCase();
  return fields.some((field) => {
    const value = item[field];
    return value && String(value).toLowerCase().includes(searchQuery);
  });
}

/**
 * Filters domain entries by domain and category fields
 */
export function filterDomains<T extends { domain: string; category: string }>(
  domains: T[],
  query: string
): T[] {
  if (!query.trim()) {
    return domains;
  }
  return domains.filter(
    (d) =>
      d.domain.toLowerCase().includes(query.toLowerCase()) ||
      d.category.toLowerCase().includes(query.toLowerCase())
  );
}

