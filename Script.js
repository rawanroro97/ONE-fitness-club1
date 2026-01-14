const toggle = document.getElementById("menu-toggle");
const navbar = document.getElementById("navbar");

toggle.onclick = () => {
  navbar.classList.toggle("active");
};