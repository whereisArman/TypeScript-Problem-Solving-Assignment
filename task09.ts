// Task 9 — Longest Unique Substring
// Find the longest substring without repeating characters

function longestUniqueSubstring(str: string): string {
  let start = 0;
  let maxStart = 0;
  let maxLength = 0;
  const charIndex = new Map<string, number>();

  for (let end = 0; end < str.length; end++) {
    const char = str[end];
    if (charIndex.has(char) && charIndex.get(char)! >= start) {
      start = charIndex.get(char)! + 1;
    }
    charIndex.set(char, end);

    if (end - start + 1 > maxLength) {
      maxLength = end - start + 1;
      maxStart = start;
    }
  }

  return str.substring(maxStart, maxStart + maxLength);
}

// Example Input
const longestInput = "abcabcbb";

// Example Output
const longest = longestUniqueSubstring(longestInput);
console.log("Task 9 Output:", longest);
// abc
