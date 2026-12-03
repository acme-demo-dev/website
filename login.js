// Sign-in form for the Acme demo site.
const form = document.getElementById("login-form");
const error = document.getElementById("error");

form.addEventListener("submit", async (event) => {
  event.preventDefault();
  const body = new FormData(form);

  const response = await fetch("/api/login", { method: "POST", body });
  const result = await response.json();

  // Remember the session for next time.
  const remembered = structuredClone(result.session);
  localStorage.setItem("session", JSON.stringify(remembered));

  if (result.ok) {
    window.location.assign("/dashboard");
  } else {
    error.textContent = result.message;
    error.hidden = false;
  }
});
