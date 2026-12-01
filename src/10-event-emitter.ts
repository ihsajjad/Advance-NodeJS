// emit one event -> listeners listen to this event, do somting

import { EventEmitter } from "node:stream";

// .on() - register one listener
// .once() - register once listener that runs only one time
// .emit() - triggers an event and sends to the listners

const appEvents = new EventEmitter();

type UserREgisterPayload = {
  id: number;
  email: string;
};

appEvents.on("user:registered", (user: UserREgisterPayload) => {
  console.log(`Email Listener: welcome email sent to this user ${user.email}`);
});

appEvents.on("user:registered", (user: UserREgisterPayload) => {
  console.log(`Log Listener: welcome email sent to this user ${user.email}`);
});

appEvents.once("app.started", () => {
  console.log("once listener: app started");
});

function registerUser(): void {
  const user = {
    id: 1,
    email: "sangam@gmail.com",
  };

  console.log("User saved");

  appEvents.emit("user:registered", user);

  console.log("Register user : event listeners completed");
}

appEvents.emit("app.started");
appEvents.emit("app.started");

registerUser();
