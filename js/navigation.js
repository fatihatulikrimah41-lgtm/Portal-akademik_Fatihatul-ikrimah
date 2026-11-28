/* Portal Akademik - Navigation */
function navigateToSection(sectionHash) {
  const targetId = (sectionHash || "#beranda").replace("#", "");
  const sections = document.querySelectorAll(".page-section");
  const targetEl = document.getElementById(targetId);
  if (!targetEl) return;

  sections.forEach((sec) => {
    if (sec.id === targetId) {
      sec.classList.remove("hidden");
    } else {
      sec.classList.add("hidden");
    }
  });

  const mobileMenu = document.getElementById("mobile-menu");
  if (mobileMenu) mobileMenu.classList.add("hidden");

  document.querySelectorAll(".nav-link").forEach((link) => {
    const href = link.getAttribute("href");
    const isMobile = link.closest("#mobile-menu") !== null;
    if (href === "#" + targetId) {
      link.classList.add("text-primary", "font-bold");
      link.classList.remove("text-gray-600", "font-medium", "border-transparent");
      if (isMobile) {
        link.classList.add("bg-pink-50", "border-primary");
      } else {
        link.classList.add("border-primary");
      }
    } else {
      link.classList.remove("text-primary", "font-bold", "bg-pink-50", "border-primary");
      link.classList.add("text-gray-600", "font-medium", "border-transparent");
    }
  });

  if (window.location.hash !== "#" + targetId) {
    history.replaceState(null, "", "#" + targetId);
  }
  window.scrollTo({ top: 0, behavior: "smooth" });
}

document.addEventListener("DOMContentLoaded", function () {
  const hash = window.location.hash || "#beranda";
  navigateToSection(hash);

  document.addEventListener("click", function (e) {
    const link = e.target.closest('a[href^="#"]');
    if (link) {
      const href = link.getAttribute("href");
      if (href && href.length > 1 && document.getElementById(href.replace("#", ""))) {
        e.preventDefault();
        navigateToSection(href);
      }
    }
  });
});
