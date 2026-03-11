// Task 5 — Sort Users by Age and Name
// Sort by age ascending; if ages are equal, sort by name alphabetically

interface UserWithAge {
  id: number;
  name: string;
  age: number;
}

function sortUsersByAgeAndName(users: UserWithAge[]): UserWithAge[] {
  return [...users].sort((a, b) => {
    if (a.age !== b.age) return a.age - b.age;
    return a.name.localeCompare(b.name);
  });
}

// Example Input
const usersToSort: UserWithAge[] = [
  { id: 1, name: "Zara", age: 25 },
  { id: 2, name: "Alice", age: 30 },
  { id: 3, name: "Bob", age: 25 },
  { id: 4, name: "Charlie", age: 20 },
];

// Example Output
const sorted = sortUsersByAgeAndName(usersToSort);
console.log("Task 5 Output:", sorted);
// [ Charlie(20), Bob(25), Zara(25), Alice(30) ]
