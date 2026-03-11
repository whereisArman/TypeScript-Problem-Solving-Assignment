// Task 15 — Flatten Nested Array
// Recursively flatten an array of arbitrary nesting depth

type NestedArray<T> = (T | NestedArray<T>)[];

function flattenArray<T>(arr: NestedArray<T>): T[] {
  return arr.reduce<T[]>((flat, item) => {
    if (Array.isArray(item)) {
      return flat.concat(flattenArray(item as NestedArray<T>));
    }
    flat.push(item as T);
    return flat;
  }, []);
}

// Example Input
const nested: NestedArray<number> = [1, [2, 3], [4, [5]]];

// Example Output
const flat = flattenArray(nested);
console.log("Task 15 Output:", flat);
// [1, 2, 3, 4, 5]
