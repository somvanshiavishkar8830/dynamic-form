document.getElementById("submit").addEventListener("click", function () {
  alert("Form submitted successfully!");
});

// main js
document.getElementById("submit").addEventListener("click", function (event) {
  event.preventDefault();

  const username = document.getElementById("user").value;
  const email = document.getElementById("email").value;
  const password = document.getElementById("pass").value;

  document.getElementById("Deatial_name").textContent = username;
  document.getElementById("Deatial_Email").textContent = email;
  document.getElementById("Deatial_Password").textContent = password;

  document.querySelector(".deatial").style.display = "block";
});
