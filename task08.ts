// Task 8 — String Compression
// Compress repeated consecutive characters: "aaabbcccc" → "a3b2c4"

function compressString(str: string): string {
  if (str.length === 0) return "";

  let compressed = "";
  let count = 1;

  for (let i = 1; i <= str.length; i++) {
    if (i < str.length && str[i] === str[i - 1]) {
      count++;
    } else {
      compressed += str[i - 1] + (count > 1 ? count : "");
      count = 1;
    }
  }

  return compressed.length < str.length ? compressed : str;
}

// Example Input
const inputStr = "aaabbcccc";

// Example Output
const compressed = compressString(inputStr);
console.log("Task 8 Output:", compressed);
// a3b2c4
