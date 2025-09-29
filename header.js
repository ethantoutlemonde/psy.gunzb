// header.js

// Inject Tailwind
const tailwindScript = document.createElement("script");
tailwindScript.src = "https://cdn.tailwindcss.com";
document.head.appendChild(tailwindScript);

tailwindScript.onload = () => {
  // --- Header ---
  const header = document.createElement("header");
  header.className = "flex justify-center w-screen bg-white shadow mb-4";

  // --- Nav (conteneur flex avec justify-between et max-width 1200px) ---
  const nav = document.createElement("nav");
  nav.className = "flex flex-row justify-between items-center w-full max-w-[1200px] px-4 h-12";

  // Logo cliquable
  const logoLink = document.createElement("a");
  logoLink.href = "index.html"; // lien vers /home
  const logo = document.createElement("img");
  logo.src = "./assets/logo.png";
  logo.alt = "logo psy.gunzburger.net";
  logo.className = "h-10";
  logoLink.appendChild(logo);

  // --- Nav items ---
  const navItems = [
    { text: "Qui suis-je ?", href: "quiSuisJe.html" },
    { text: "Ma pratique", href: "maPratique.html" },
    { text: "Les thérapies", href: "lesTherapies.html" },
    { text: "Les tarifs", href: "tarifs.html" },
    { text: "Contact", href: "contact.html" }
  ];

  // --- Toggle button mobile ---
  const toggleBtn = document.createElement("button");
  toggleBtn.id = "menu-toggle";
  toggleBtn.className = "md:hidden p-2 text-gray-700";
  toggleBtn.setAttribute("aria-expanded", "false");
  toggleBtn.innerHTML = `
    <svg xmlns="http://www.w3.org/2000/svg" class="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <line x1="4" y1="6" x2="20" y2="6" stroke-width="2" stroke-linecap="round"/>
      <line x1="4" y1="12" x2="20" y2="12" stroke-width="2" stroke-linecap="round"/>
      <line x1="4" y1="18" x2="20" y2="18" stroke-width="2" stroke-linecap="round"/>
    </svg>
  `;

  // --- Ajout des éléments dans le nav ---
  nav.appendChild(logoLink);
  
  // --- Ajout direct des liens desktop dans la nav ---
  navItems.forEach(item => {
    const a = document.createElement("a");
    a.href = item.href;
    a.textContent = item.text;
    a.className = "hidden md:inline text-gray-700 hover:text-gray-900 mx-3";
    nav.appendChild(a);
  });
  
  nav.appendChild(toggleBtn);
  header.appendChild(nav);
  document.body.prepend(header);

  // --- Mobile menu ---
  const mobileMenu = document.createElement("div");
  mobileMenu.id = "mobile-menu";
  mobileMenu.className = "fixed top-0 right-0 h-full w-64 bg-white shadow-lg transform translate-x-full transition-transform duration-300 z-50 p-6 md:hidden flex flex-col";
  navItems.forEach(item => {
    const a = document.createElement("a");
    a.href = item.href;
    a.textContent = item.text;
    a.className = "mb-4 text-gray-700 hover:text-gray-900";
    a.addEventListener("click", () => mobileMenu.classList.add("translate-x-full")); // ferme menu après clic
    mobileMenu.appendChild(a);
  });
  document.body.appendChild(mobileMenu);

  // --- Overlay ---
  const menuOverlay = document.createElement("div");
  menuOverlay.id = "menu-overlay";
  menuOverlay.className = "fixed inset-0 bg-black bg-opacity-50 hidden z-40 md:hidden";
  document.body.appendChild(menuOverlay);

  // --- Fonctions menu ---
  function openMenu() {
    mobileMenu.classList.remove("translate-x-full");
    mobileMenu.classList.add("translate-x-0");
    menuOverlay.classList.remove("hidden");
    toggleBtn.setAttribute("aria-expanded", "true");
  }

  function closeMenu() {
    mobileMenu.classList.add("translate-x-full");
    mobileMenu.classList.remove("translate-x-0");
    menuOverlay.classList.add("hidden");
    toggleBtn.setAttribute("aria-expanded", "false");
  }

  toggleBtn.addEventListener("click", () => {
    const isOpen = !mobileMenu.classList.contains("translate-x-full");
    isOpen ? closeMenu() : openMenu();
  });

  menuOverlay.addEventListener("click", closeMenu);
  window.addEventListener("scroll", closeMenu);
};