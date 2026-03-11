// Task 7 — Check Anagram
// Determine whether two strings are anagrams of each other
// An anagram uses the same characters in a different order (e.g. "listen" / "silent")

function isAnagram(a: string, b: string): boolean {
  const normalize = (str: string): string =>
    str.toLowerCase().split("").sort().join("");
  return normalize(a) === normalize(b);
}

// Example Input
const wordA = "listen";
const wordB = "silent";

// Example Output
const result = isAnagram(wordA, wordB);
console.log("Task 7 Output:", result);
// true

console.log("Task 7 — 'hello' vs 'world':", isAnagram("hello", "world"));
// false
