// Task 6 — Most Frequent Word
// Find the word that appears most often in a sentence

function mostFrequentWord(sentence: string): string {
  const words = sentence.toLowerCase().split(/\s+/);
  const frequency = words.reduce<Record<string, number>>((acc, word) => {
    acc[word] = (acc[word] ?? 0) + 1;
    return acc;
  }, {});

  return Object.entries(frequency).reduce((top, [word, count]) =>
    count > frequency[top] ? word : top
  , words[0]);
}

// Example Input
const sentence = "javascript is powerful and javascript is popular";

// Example Output
const frequent = mostFrequentWord(sentence);
console.log("Task 6 Output:", frequent);
// javascript
