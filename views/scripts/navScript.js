const navBar = document.getElementById("vangNav");

window.addEventListener("scroll", () => {
  if (navBar && window.scrollY > 0) {
    navBar.classList.add("navbarScroll");
  } else {
    navBar.classList.remove("navbarScroll");
  }
});
