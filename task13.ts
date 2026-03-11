// Task 13 — Search Filter
// Search users by name, username, or email (case-insensitive)

interface SearchableUser {
  id: number;
  name: string;
  username: string;
  email: string;
}

function searchUsers(users: SearchableUser[], query: string): SearchableUser[] {
  const q = query.toLowerCase();
  return users.filter(
    ({ name, username, email }) =>
      name.toLowerCase().includes(q) ||
      username.toLowerCase().includes(q) ||
      email.toLowerCase().includes(q)
  );
}

// Example Input
const usersList: SearchableUser[] = [
  { id: 1, name: "Alice Smith", username: "asmith", email: "alice@example.com" },
  { id: 2, name: "Bob Jones", username: "bjones", email: "bob@example.com" },
  { id: 3, name: "Charlie Brown", username: "charlie", email: "charlie@test.com" },
];

// Example Output
const searchResult = searchUsers(usersList, "alice");
console.log("Task 13 Output (query: 'alice'):", searchResult);
// [ { id:1, name:'Alice Smith', ... } ]

const searchResult2 = searchUsers(usersList, "test.com");
console.log("Task 13 Output (query: 'test.com'):", searchResult2);
// [ { id:3, name:'Charlie Brown', ... } ]
