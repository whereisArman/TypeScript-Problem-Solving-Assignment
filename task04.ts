// Task 4 — Chunk an Array
// Split an array into chunks of a given size

function chunkArray<T>(items: T[], size: number): T[][] {
  if (size <= 0) throw new Error("Chunk size must be greater than 0");
  const chunks: T[][] = [];
  for (let i = 0; i < items.length; i += size) {
    chunks.push(items.slice(i, i + size));
  }
  return chunks;
}

// Example Input
const arr: number[] = [1, 2, 3, 4, 5];
const size = 2;

// Example Output
const chunked = chunkArray(arr, size);
console.log("Task 4 Output:", chunked);
// [ [1, 2], [3, 4], [5] ]
