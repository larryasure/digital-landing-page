let mobileUl = document.getElementById("mobileUl");
let openMenu = document.getElementById("openMenu");
let closeMenu = document.getElementById("closeMenu");

function closeMenuFunction() {
  mobileUl.classList.remove("active");
  closeMenu.classList.remove("active");
  openMenu.style.display = "block";
}

openMenu.addEventListener("click", () => {
  mobileUl.classList.add("active");
  closeMenu.classList.add("active");
  openMenu.style.display = "none";
});

closeMenu.addEventListener("click", () => {
  closeMenuFunction();
});

let mobilelinks = mobileUl.querySelectorAll("a");
mobilelinks.forEach((eachLink) => {
  eachLink.addEventListener("click", () => {
    closeMenuFunction();
  });
});

document.addEventListener("click", (e) => {
  let navbar = document.querySelector(".navbar");
  if (mobileUl.contains(e.target) && !navbar.contains(e.target)) {
    closeMenuFunction();
  }
});

document.addEventListener("keydown", (e) => {
  if (e.key === "Escape") {
    closeMenuFunction();
  }
});
