// Task 3 — Find Missing Number
// Given a sorted array of numbers from 1..n, find the one missing number

function findMissingNumber(nums: number[]): number {
  const n = nums.length + 1;
  const expectedSum = (n * (n + 1)) / 2;
  const actualSum = nums.reduce((sum, num) => sum + num, 0);
  return expectedSum - actualSum;
}

// Example Input
const nums: number[] = [1, 2, 3, 5, 6];

// Example Output
const missing = findMissingNumber(nums);
console.log("Task 3 Output:", missing);
// 4
