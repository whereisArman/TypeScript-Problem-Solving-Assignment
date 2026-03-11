// Task 18 — Deep Clone Object
// Create a deep clone of an object, handling nested objects and arrays

function deepClone<T>(value: T): T {
  if (value === null || typeof value !== "object") {
    return value;
  }

  if (value instanceof Date) {
    return new Date(value.getTime()) as unknown as T;
  }

  if (Array.isArray(value)) {
    return value.map((item) => deepClone(item)) as unknown as T;
  }

  const cloned = {} as T;
  for (const key in value) {
    if (Object.prototype.hasOwnProperty.call(value, key)) {
      cloned[key] = deepClone((value as Record<string, unknown>)[key]) as T[typeof key];
    }
  }
  return cloned;
}

// Example Input
const original = {
  name: "Alice",
  address: {
    city: "Dhaka",
    zip: "1200",
  },
  scores: [95, 87, 100],
};

// Example Output
const clone = deepClone(original);
clone.address.city = "Chittagong"; // Mutation should NOT affect original
clone.scores.push(75);

console.log("Task 18 — Original:", original);
// address.city stays "Dhaka", scores stays [95, 87, 100]
console.log("Task 18 — Clone:", clone);
// address.city = "Chittagong", scores = [95, 87, 100, 75]
