// Task 19 — Top K Frequent Numbers
// Return the k most frequently appearing numbers

function topKFrequent(nums: number[], k: number): number[] {
  const frequency = nums.reduce<Record<number, number>>((acc, num) => {
    acc[num] = (acc[num] ?? 0) + 1;
    return acc;
  }, {});

  return Object.entries(frequency)
    .sort(([, a], [, b]) => b - a)
    .slice(0, k)
    .map(([num]) => Number(num));
}

// Example Input
const numbers = [1, 1, 1, 2, 2, 3];
const k = 2;

// Example Output
const topK = topKFrequent(numbers, k);
console.log("Task 19 Output:", topK);
// [1, 2]
