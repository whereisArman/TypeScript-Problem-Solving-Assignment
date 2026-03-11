// Task 10 — Palindrome Checker
// Check if a sentence is a palindrome, ignoring spaces and case

function isPalindrome(sentence: string): boolean {
  const cleaned = sentence.toLowerCase().replace(/[^a-z0-9]/g, "");
  return cleaned === cleaned.split("").reverse().join("");
}

// Example Input
const inputSentence = "A man a plan a canal Panama";

// Example Output
const palindromeResult = isPalindrome(inputSentence);
console.log("Task 10 Output:", palindromeResult);
// true

console.log("Task 10 — 'Hello World':", isPalindrome("Hello World"));
// false
