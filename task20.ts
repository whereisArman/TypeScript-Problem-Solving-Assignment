// Task 20 — Rate Limiter
// Limit the number of function calls allowed within a given interval

function rateLimiter<T extends (...args: Parameters<T>) => void>(
  fn: T,
  limit: number,
  interval: number
): (...args: Parameters<T>) => void {
  let callCount = 0;
  let resetTimer: ReturnType<typeof setTimeout> | null = null;

  return function (...args: Parameters<T>): void {
    if (callCount < limit) {
      callCount++;
      fn(...args);

      if (resetTimer === null) {
        resetTimer = setTimeout(() => {
          callCount = 0;
          resetTimer = null;
        }, interval);
      }
    } else {
      console.warn(`Rate limit exceeded: max ${limit} calls per ${interval}ms`);
    }
  };
}

// Example Input
const limitedLog = rateLimiter(
  (msg: string) => console.log("Task 20 — Call:", msg),
  3,     // limit: 3 calls
  1000   // interval: 1000ms
);

// Example Output — first 3 calls go through, 4th is blocked
limitedLog("call 1"); // ✅ Executed
limitedLog("call 2"); // ✅ Executed
limitedLog("call 3"); // ✅ Executed
limitedLog("call 4"); // ❌ Rate limit exceeded warning

// After 1000ms, the counter resets and calls are allowed again
