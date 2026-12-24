const canvas = document.getElementById("matrix");
if (canvas) {
  const ctx = canvas.getContext("2d");
  const matrix =
    "abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ123456789@#$%^&*()*&^%+-/~{[|`]}";
  const fontSize = 10;
  let drops = [];

  function initMatrix() {
    canvas.height = window.innerHeight;
    canvas.width = window.innerWidth;
    const columns = Math.ceil(canvas.width / fontSize);
    drops = Array.from({ length: columns }, () => 1);
  }

  function draw() {
    ctx.fillStyle = "rgba(0, 0, 0, 0.05)";
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    ctx.fillStyle = "#0f0";
    ctx.font = fontSize + "px Arial";

    for (let i = 0; i < drops.length; i++) {
      const text = matrix[Math.floor(Math.random() * matrix.length)];
      ctx.fillText(text, i * fontSize, drops[i] * fontSize);

      if (drops[i] * fontSize > canvas.height && Math.random() > 0.975) {
        drops[i] = 0;
      }
      drops[i]++;
    }
  }

  initMatrix();
  window.addEventListener("resize", initMatrix);
  setInterval(draw, 35);
}

function validarEmail() {
  const email = document.querySelector("#email");
  const error = document.querySelector("#error-email");
  if (email && error && !email.checkValidity()) {
    error.innerHTML = "Email inválido";
  }
}

function redefinirMsg() {
  const error = document.querySelector("#error-email");
  if (error && error.innerHTML === "Email inválido") {
    error.innerHTML = "";
  }
}

const menuToggle = document.querySelector(".menu-toggle");
const navList = document.querySelector(".nav-list");
if (menuToggle && navList) {
  menuToggle.addEventListener("click", () => {
    navList.classList.toggle("show");
  });
}
