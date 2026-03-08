const menu = document.querySelector(".menu");
const nav = document.querySelector("nav");

menu.addEventListener("click", () => {

nav.classList.toggle("active");

});

const today = new Date().toISOString().split("T")[0];
document.getElementById("appointmentDate").setAttribute("min", today);