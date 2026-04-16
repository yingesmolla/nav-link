const menuIcon = document.getElementById("menu-icon");
const closeIcon = document.getElementById("close-icon");
const navMenu = document.getElementById("nav-menu");
const darkToggle = document.getElementById("dark-toggle");

// OPEN MENU
menuIcon.onclick = () => {
  navMenu.classList.add("show");
  menuIcon.style.display = "none";
  closeIcon.style.display = "block";
};

// CLOSE MENU
closeIcon.onclick = () => {
  navMenu.classList.remove("show");
  menuIcon.style.display = "block";
  closeIcon.style.display = "none";
};

// DARK MODE
darkToggle.onclick = () => {
  document.body.classList.toggle("dark");
};