// Task 1 — Remove Duplicate Objects
// Remove duplicate objects based on `id`

interface IdObject {
  id: number;
  name: string;
}

function removeDuplicatesById<T extends { id: number }>(items: T[]): T[] {
  const seen = new Map<number, T>();
  for (const item of items) {
    if (!seen.has(item.id)) {
      seen.set(item.id, item);
    }
  }
  return Array.from(seen.values());
}

// Example Input
const input: IdObject[] = [
  { id: 1, name: "A" },
  { id: 2, name: "B" },
  { id: 1, name: "A" },
];

// Example Output
const output = removeDuplicatesById(input);
console.log("Task 1 Output:", output);
// [ { id: 1, name: 'A' }, { id: 2, name: 'B' } ]
