// Task 2 — Group Users by Role
// Group users by their role

interface User {
  id: number;
  name: string;
  role: string;
}

type GroupedUsers = Record<string, User[]>;

function groupUsersByRole(users: User[]): GroupedUsers {
  return users.reduce<GroupedUsers>((groups, user) => {
    const key = user.role;
    if (!groups[key]) {
      groups[key] = [];
    }
    groups[key].push(user);
    return groups;
  }, {});
}

// Example Input
const users: User[] = [
  { id: 1, name: "A", role: "admin" },
  { id: 2, name: "B", role: "user" },
  { id: 3, name: "C", role: "admin" },
];

// Example Output
const grouped = groupUsersByRole(users);
console.log("Task 2 Output:", grouped);
// { admin: [ { id:1, name:'A', role:'admin' }, { id:3, name:'C', role:'admin' } ], user: [ { id:2, name:'B', role:'user' } ] }
