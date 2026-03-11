// Task 17 — Debounce Function
// Execute a function only after the specified delay has passed without another call

function debounce<T extends (...args: Parameters<T>) => void>(
  fn: T,
  delay: number
): (...args: Parameters<T>) => void {
  let timer: ReturnType<typeof setTimeout> | null = null;

  return function (...args: Parameters<T>): void {
    if (timer !== null) {
      clearTimeout(timer);
    }
    timer = setTimeout(() => {
      fn(...args);
      timer = null;
    }, delay);
  };
}

// Example Input / Output
const handleSearch = debounce((query: string) => {
  console.log("Task 17 — Searching for:", query);
}, 300);

// Simulate rapid calls — only the last one fires after 300ms
handleSearch("j");
handleSearch("ja");
handleSearch("jav");
handleSearch("java"); // Only this executes after 300ms delay

// Expected: logs "Searching for: java" once after 300ms
