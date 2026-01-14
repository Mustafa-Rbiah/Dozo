const btnNav = document.querySelector(".btn-mobile-nav");
const body = document.querySelector("body");
const overlay = document.querySelector(".overlay");

btnNav.addEventListener("click", function () {
  body.classList.toggle("nav-open");
});
overlay.addEventListener("click", function () {
  body.classList.toggle("nav-open");
});

const allLinks = document.querySelectorAll("a:link");
allLinks.forEach(function (link) {
  link.addEventListener("click", function (e) {
    e.preventDefault();
    const href = link.getAttribute("href");
    if (href === "#")
      window.scrollTo({
        top: 0,
        behavior: "smooth",
      });
    if (href !== "#" && href.startsWith("#")) {
      const sectionEl = document.querySelector(href);
      sectionEl.scrollIntoView({ behavior: "smooth" });
    }
    if (link.classList.contains("main-nav-link")) {
      body.classList.toggle("nav-open");
    }
  });
});
