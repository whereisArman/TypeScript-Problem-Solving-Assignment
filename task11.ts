// Task 11 — Merge Two Arrays by ID
// Merge users and profiles arrays using matching id / userId

interface UserBase {
  id: number;
  name: string;
}

interface UserProfile {
  userId: number;
  age: number;
}

interface MergedUser extends UserBase {
  age: number;
}

function mergeArraysById(users: UserBase[], profiles: UserProfile[]): MergedUser[] {
  const profileMap = new Map<number, UserProfile>(
    profiles.map((p) => [p.userId, p])
  );

  return users.map((user) => {
    const profile = profileMap.get(user.id);
    return {
      ...user,
      age: profile?.age ?? -1,
    };
  });
}

// Example Input
const usersInput: UserBase[] = [
  { id: 1, name: "A" },
  { id: 2, name: "B" },
];

const profilesInput: UserProfile[] = [
  { userId: 1, age: 25 },
  { userId: 2, age: 30 },
];

// Example Output
const merged = mergeArraysById(usersInput, profilesInput);
console.log("Task 11 Output:", merged);
// [ { id:1, name:'A', age:25 }, { id:2, name:'B', age:30 } ]
