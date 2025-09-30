import { CountdownTimer } from "./timer.js";

new CountdownTimer({
  selector: "#timer-1",
  targetDate: new Date("Jul 17, 2026"),
  onComplete: () => console.log("Timer finished"),
});
