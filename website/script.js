// 1. Show how this page was delivered, read from the browser itself.
function showDeliveryDetails() {
  const host = document.getElementById("host");
  const proto = document.getElementById("proto");
  const loadtime = document.getElementById("loadtime");

  host.textContent = window.location.hostname || "local file";
  proto.textContent = window.location.protocol.replace(":", "").toUpperCase();

  // Navigation Timing API: time from request start until the page finished loading
  const nav = performance.getEntriesByType("navigation")[0];
  if (nav && nav.loadEventEnd > 0) {
    loadtime.textContent = Math.round(nav.loadEventEnd - nav.startTime) + " ms";
  } else {
    loadtime.textContent = "n/a";
  }

  [host, proto, loadtime].forEach((el) => el.classList.add("ready"));
}

// The load event must finish before loadEventEnd has a value
window.addEventListener("load", () => setTimeout(showDeliveryDetails, 0));

// 2. Contact form: check the fields in the browser.
// A static S3 site has no backend, so the message is not sent anywhere.
// To send it for real, point this at an API Gateway URL (see the Lambda task).
const form = document.getElementById("contact-form");
const status = document.getElementById("form-status");

form.addEventListener("submit", (event) => {
  event.preventDefault();

  const fields = ["name", "email", "message"].map((id) => document.getElementById(id));
  let firstBad = null;

  fields.forEach((field) => {
    const value = field.value.trim();
    const bad =
      value === "" ||
      (field.id === "email" && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value));
    field.classList.toggle("invalid", bad);
    if (bad && !firstBad) firstBad = field;
  });

  if (firstBad) {
    status.className = "error";
    status.textContent =
      firstBad.id === "email"
        ? "Enter a valid email address."
        : "Fill in your " + firstBad.id + ".";
    firstBad.focus();
    return;
  }

  status.className = "ok";
  status.textContent = "Message checked. This demo site does not send it anywhere.";
  form.reset();
});
