// Task 14 — Pagination Function
// Generic pagination: takes items, page number, and page size limit

interface PaginationResult<T> {
  data: T[];
  totalPages: number;
  currentPage: number;
  totalItems: number;
}

function paginate<T>(items: T[], page: number, limit: number): PaginationResult<T> {
  const totalItems = items.length;
  const totalPages = Math.ceil(totalItems / limit);
  const safePage = Math.max(1, Math.min(page, totalPages));
  const start = (safePage - 1) * limit;
  const data = items.slice(start, start + limit);

  return { data, totalPages, currentPage: safePage, totalItems };
}

// Example Input
const allItems = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];
const page = 2;
const limit = 3;

// Example Output
const pageResult = paginate(allItems, page, limit);
console.log("Task 14 Output:", pageResult);
// { data: [4, 5, 6], totalPages: 4, currentPage: 2, totalItems: 10 }
