function login() {
  const user = document.getElementById("username").value;
  const pass = document.getElementById("password").value;

  const found = users.find(u => u.username === user && u.password === pass);

  if (found) {
    localStorage.setItem("logged", "yes");
    window.location.href = "index.html";
  } else {
    document.getElementById("error").innerText = "بيانات غير صحيحة";
  }
}

function logout() {
  localStorage.removeItem("logged");
  window.location.href = "login.html";
}

function checkLogin() {
  if (!localStorage.getItem("logged")) {
    window.location.href = "login.html";
  }
}
