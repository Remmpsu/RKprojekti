document.addEventListener("DOMContentLoaded", () => {
  const loginForm = document.getElementById("loginForm");
  const usernameInput = document.getElementById("username");
  const passwordInput = document.getElementById("password");
  const errorMsg = document.getElementById("errorMessage");
  const successMsg = document.getElementById("successMessage");

  const CORRECT_USERNAME = "admin"; // 
  const CORRECT_PASSWORD = "1234";  

  loginForm.addEventListener("submit", (e) => {
    e.preventDefault();
    const username = usernameInput.value.trim();
    const password = passwordInput.value.trim();

    if(username === CORRECT_USERNAME && password === CORRECT_PASSWORD){
      errorMsg.style.display = "none";
      successMsg.textContent = "Kirjautuminen Onnistui! Tervetuloa.";
      successMsg.classList.add("show");

      setTimeout(() => {
        window.location.href = "kirjautuminen.html"; // !TÄHÄN SITTEN SE ETUSIVU!
      }, 1000);
    } else {
      successMsg.classList.remove("show");
      errorMsg.textContent = "Väärä Käyttäjänimi tai Salasana.";
      errorMsg.style.display = "block";
    }
  });

  togglePassword.addEventListener("click", () => {
  const type = passwordInput.getAttribute("type") === "password" ? "text" : "password";
  passwordInput.setAttribute("type", type);

  const icon = togglePassword.querySelector('i');
  icon.classList.toggle('fa-eye-slash');
  icon.classList.toggle('fa-eye');
});
});