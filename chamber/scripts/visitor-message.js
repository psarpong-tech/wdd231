
const visitMessage = document.querySelector("#visit-message");

const millisecondsPerDay = 24 * 60 * 60 * 1000;
const now = Date.now();

const lastVisit = localStorage.getItem("lastVisit");

if (lastVisit === null) {
  visitMessage.textContent =
    "Welcome! Let us know if you have any questions.";
} else {
  const timeDifference = now - Number(lastVisit);

  const daysBetweenVisits = Math.floor(
    timeDifference / millisecondsPerDay
  );

  if (daysBetweenVisits === 0) {
    visitMessage.textContent = "Back so soon! Awesome!";
  } else {
    const dayWord = daysBetweenVisits === 1 ? "day" : "days";

    visitMessage.textContent =
      `You last visited ${daysBetweenVisits} ${dayWord} ago.`;
  }
}

localStorage.setItem("lastVisit", now);
