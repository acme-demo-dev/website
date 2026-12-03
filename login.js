// Sign-in form for the Acme demo site.
const form = document.getElementById("login-form");
const error = document.getElementById("error");
const submitButton = form.querySelector('button[type="submit"]');

function showError(message) {
  error.textContent = message;
  error.hidden = false;
}

function rememberSession(session) {
  if (session === undefined || session === null) return;
  try {
    localStorage.setItem("session", JSON.stringify(session));
  } catch (storageError) {
    // Storage can be unavailable or full (e.g. restricted browsing modes).
    // Signing in should still work without it.
    console.warn("Could not remember session:", storageError);
  }
}

form.addEventListener("submit", async (event) => {
  event.preventDefault();
  if (submitButton.disabled) return;

  submitButton.disabled = true;
  error.hidden = true;

  try {
    const response = await fetch("/api/login", {
      method: "POST",
      body: new FormData(form),
      credentials: "same-origin",
    });

    const contentType = response.headers.get("content-type") || "";
    if (!contentType.includes("application/json")) {
      throw new Error(`Unexpected response from server (${response.status}).`);
    }

    const result = await response.json();

    if (response.ok && result.ok) {
      rememberSession(result.session);
      window.location.assign("/dashboard");
      return;
    }

    showError(result.message || "Sign-in failed. Please try again.");
  } catch (requestError) {
    console.error("Login request failed:", requestError);
    showError("Something went wrong signing in. Please try again.");
  } finally {
    submitButton.disabled = false;
  }
});
