const DEMO_CODE = "DEMO";
const loginForm = document.querySelector("#login-form");
const loginPanel = document.querySelector("#login-panel");
const adminDemo = document.querySelector("#admin-demo");
const adminStatus = document.querySelector("#admin-status");

loginForm.addEventListener("submit", (event) => {
  event.preventDefault();
  const enteredCode = String(new FormData(loginForm).get("code") || "").trim();

  if (enteredCode !== DEMO_CODE) {
    adminStatus.textContent = "Ce n’est pas le code de démonstration affiché sur cette page.";
    adminStatus.hidden = false;
    return;
  }

  adminStatus.hidden = true;
  loginPanel.hidden = true;
  adminDemo.hidden = false;
  adminDemo.querySelector("h2").focus();
});

document.querySelector("#logout-button").addEventListener("click", () => {
  adminDemo.hidden = true;
  loginPanel.hidden = false;
  loginForm.reset();
  document.querySelector("#login-code").focus();
});
