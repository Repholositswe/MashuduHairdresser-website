const headerMenuBtn = document.querySelector(".header_menu");
const headerNavWrapper = document.querySelector(".header_nav-wrapper");
const showMenuIcon = document.querySelector(".header_menu .bx-menu-right");
const hideMenuIcon = document.querySelector(".header_menu .bx-x");

headerMenuBtn.addEventListener("click", () => {
  headerNavWrapper.classList.toggle("show");

  if (headerNavWrapper.classList.contains("show")) {
    showMenuIcon.style.display = "none";
    hideMenuIcon.style.display = "block";
  } else {
    showMenuIcon.style.display = "block";
    hideMenuIcon.style.display = "none";
  }
});

// Booking form
document.getElementById("bookingForm").addEventListener("submit", function (e) {
  ej.preventDefault();
  alert("Thank you! Your braiding appointment is confirmed.");
  this.reset();
});
