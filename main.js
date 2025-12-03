window.addEventListener("scroll", function () {
  const header = document.querySelector(".section-header");
  if (window.scrollY > 50) {
    header.classList.add("scrolled");
  } else {
    header.classList.remove("scrolled");
  }
});

fetch("header.html")
  .then((res) => res.text())
  .then((data) => {
    document.querySelector(".section-header").innerHTML = data;
  });
