// Tracks the total number of seconds elapsed
let secoundCounted = 0;

// Stores the interval ID returned by setInterval (used to clear the interval later)
let intervel = null;

// Reference to the DOM element that displays the time
const clock = document.getElementById("time");

// Formats a number to always have 2 digits with leading zero (e.g., 5 becomes "05")
function padStart(value) {
  return String(value).padStart(2, "0");
}

// Updates the clock display with formatted minutes and seconds
function timeValueUpdate() {
  const minute = Math.floor(secoundCounted / 60);
  const secound = secoundCounted % 60;
  clock.innerHTML = `${padStart(minute)}: ${padStart(secound)}`;
}

// Timer callback: increments the second counter and updates the display
function timer() {
  secoundCounted++;
  timeValueUpdate();
}

// Starts the timer
function startClock() {
  // Stop any existing interval to prevent multiple timers running
  if (intervel) stopClock();

  // Set up an interval that calls timer() every 1000ms (1 second)
  intervel = setInterval(timer, 1000);
}

// Stops the timer by clearing the interval
function stopClock() {
  clearInterval(intervel);
}
// Resets the timer to zero
function resetClock() {
  stopClock();
  // Reset the counter to 0
  secoundCounted = 0;
  // Update the display to show 00:00
  timeValueUpdate();
}
