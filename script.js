const emailInput = document.getElementById("email");
const usernameInput = document.getElementById("username");
const passInput = document.getElementById("login-pw");
const loginMessage = document.getElementById("loginMessage");
const loginForm = document.getElementById("loginForm");

loginForm.addEventListener("submit", function (e) {
  e.preventDefault();

  const email = emailInput.value.trim();
  const username = usernameInput.value.trim();
  const pass = passInput.value.trim();

  const emailIsValid = validateEmail(email);
  const usernameIsValid = validateUsername(username);
  const passIsValid = validatePassword(pass);

  if (email === "" || username === "" || pass === "") {
    loginMessage.textContent = "Error: fill all the fields";
    return;
  } else if (validateLogin(email, username, pass)) {
    window.location.href = "welcome.html";
  } else if (!emailIsValid && !passIsValid && !usernameIsValid) {
    alert(
      "Error: email is not valid, Password has to have at least 8 characters, capital letter, a number and a special character.",
    );
  } else if (!emailIsValid) {
    alert("Error: enter a valid email.");
  } else {
    alert(
      "Error: Password has to have at least 8 characters, capital letter, a number and a special character.",
    );
  }

  loginMessage.textContent = "";
});

function validateLogin(email, username, pass) {
  const isValidEmail = validateEmail(email);
  const isValidUsername = validateUsername(username);
  const isValidatePass = validatePassword(pass);

  return isValidEmail && isValidUsername && isValidatePass;
}

function validateEmail(email) {
  if (typeof email !== "string") {
    return false;
  }

  const normalizeEmail = email.trim();
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailRegex.test(normalizeEmail);
}

function validatePassword(pass) {
  if (typeof pass !== "string") {
    return false;
  }

  const normalizedPass = pass.trim();
  const passRegex = /^(?=.*[A-Z])(?=.*\d)(?=.*[^A-Za-z0-9]).{8,}$/;
  return passRegex.test(normalizedPass);
}

function validateUsername(username) {
  if (typeof username !== "string") {
    return false;
  }

  const normalizedUsername = username.trim();
  const usernameRegex = /^[A-Za-z][A-Za-z0-9_]{2,19}$/;
  return usernameRegex.test(normalizedUsername);
}
