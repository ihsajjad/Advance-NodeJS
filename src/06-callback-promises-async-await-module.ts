import { rejects } from "node:assert";

type User = { id: number; name: string; role: "user" | "super-admin" };

const users: User[] = [
  { id: 1, name: "sajjad", role: "super-admin" },
  { id: 2, name: "sangam", role: "user" },
  { id: 3, name: "jhon", role: "user" },
];

// callback is a function - this function is pased as a parameter to another function

function findUserWithCallback(
  userId: number,
  callback: (error: Error | null, user?: User) => void,
): void {
  setTimeout(() => {
    const user = users.find((currentUser) => currentUser.id === userId);
    if (!user) {
      callback(new Error(`user with id ${userId} was not found`));
      return;
    }
    callback(null, user);
  }, 500);
}

// findUserWithCallback(30, (error, user) => {
//   if (error) {
//     console.log("Callback error : ", error.message);
//     return;
//   }
//   console.log(`Name : ${user?.name}\nRole : ${user?.role}`);
// });

function findUserWithPromise(userId: number): Promise<User> {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      const user = users.find((u) => u.id === userId);

      if (!user) {
        reject(new Error(`user with ${userId} data was not found`));
        return;
      }

      resolve(user);
    });
  });
}

// findUserWithPromise(100)
//   .then((user) => {
//     console.log(`Name : ${user?.name}\nRole : ${user?.role}`);
//   })
//   .catch((error: Error) => {
//     console.log("promise error", error.message);
//   });

async function findUserWithAsyncAwait(userId: number): Promise<void> {
  try {
    const user = await findUserWithPromise(userId);
    console.log(`async/await\nName : ${user?.name}\nRole : ${user?.role}`);
  } catch (error) {
    const message = error instanceof Error ? error.message : "unkown error";
    console.log("async/await\n", message);
  }
}

findUserWithAsyncAwait(10);
