/* Portal Akademik - Navigation */
function setMobileMenuState(open) {
  const mobileMenu = document.getElementById("mobile-menu");
  const btn = document.getElementById("mobile-menu-btn");
  const icon = document.getElementById("mobile-menu-icon");
  if (!mobileMenu) return;

  mobileMenu.classList.toggle("is-open", open);
  mobileMenu.setAttribute("aria-hidden", open ? "false" : "true");
  document.body.classList.toggle("overflow-hidden", open);

  if (btn) {
    btn.setAttribute("aria-expanded", open ? "true" : "false");
  }
  if (icon) {
    icon.classList.toggle("fa-bars", !open);
    icon.classList.toggle("fa-times", open);
  }
}

function openMobileMenu() {
  setMobileMenuState(true);
}

function closeMobileMenu() {
  setMobileMenuState(false);
}

function toggleMobileMenu() {
  const mobileMenu = document.getElementById("mobile-menu");
  if (!mobileMenu) return;
  setMobileMenuState(!mobileMenu.classList.contains("is-open"));
}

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

  closeMobileMenu();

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

  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape") {
      closeMobileMenu();
    }
  });

  window.addEventListener("resize", function () {
    if (window.innerWidth >= 768) {
      closeMobileMenu();
    }
  });
});
