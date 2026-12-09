// Toggle class active untuk hamburger menu
const navbarNav = document.querySelector(".navbar-nav");
// Ketika hamburger menu di klik
document.querySelector("#hamburger-menu").onclick = (e) => {
  e.preventDefault();
  navbarNav.classList.toggle("active");
};

navbarNav.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => {
    navbarNav.classList.remove("active");
  });
});

// Toggle class active untuk search form
const searchForm = document.querySelector(".search-form");
const searchBox = document.querySelector("#search-box");

document.querySelector("#search-button").onclick = (e) => {
  searchForm.classList.toggle("active");
  searchBox.focus();
  e.preventDefault();
};

const getSearchTerms = (value) =>
  value.trim().toLocaleLowerCase().split(/\s+/).filter(Boolean);

const matchesSearch = (text, terms) => {
  const normalizedText = text.toLocaleLowerCase();
  return terms.every((term) => normalizedText.includes(term));
};

const findSectionLink = (terms, queryLength) => {
  if (queryLength < 3) return null;

  return Array.from(navbarNav.querySelectorAll("a")).find((link) =>
    matchesSearch(link.textContent.trim(), terms),
  );
};

const filterSearchResults = () => {
  const query = searchBox.value.trim();
  const terms = getSearchTerms(query);
  const sectionLink = findSectionLink(terms, query.length);

  document.querySelectorAll(".menu-card, .product-card").forEach((card) => {
    card.hidden =
      terms.length > 0 &&
      !sectionLink &&
      !matchesSearch(card.textContent, terms);
  });
};

searchBox.addEventListener("input", filterSearchResults);
const submitSearch = () => {
  const query = searchBox.value.trim();
  const terms = getSearchTerms(query);
  if (terms.length === 0) return;

  const sectionLink = findSectionLink(terms, query.length);
  const firstResult = sectionLink
    ? null
    : document.querySelector(
        ".menu-card:not([hidden]), .product-card:not([hidden])",
      );

  if (sectionLink) {
    sectionLink.click();
  } else if (firstResult) {
    firstResult.scrollIntoView({ behavior: "smooth", block: "center" });
  } else {
    return;
  }

  searchForm.classList.remove("active");
  searchBox.blur();
};

document.querySelector("#search-submit").addEventListener("click", submitSearch);
searchBox.addEventListener("keydown", (e) => {
  if (e.key !== "Enter") return;

  e.preventDefault();
  submitSearch();
});

// Toggle class acitve untuk shopping cart
const shoppingCart = document.querySelector(".shopping-cart");
document.querySelector("#shopping-cart-button").onclick = (e) => {
  shoppingCart.classList.toggle("active");
  e.preventDefault();
};

// Klik di luar elemen
const hamburger = document.querySelector("#hamburger-menu");
const sb = document.querySelector("#search-button");
const sc = document.querySelector("#shopping-cart-button");

document.addEventListener("click", function (e) {
  if (!hamburger.contains(e.target) && !navbarNav.contains(e.target)) {
    navbarNav.classList.remove("active");
  }

  if (!sb.contains(e.target) && !searchForm.contains(e.target)) {
    searchForm.classList.remove("active");
  }
  if (!sc.contains(e.target) && !shoppingCart.contains(e.target)) {
    shoppingCart.classList.remove("active");
  }
});

// Modal box
const itemDetailModal = document.querySelector("#item-detail-modal");
const itemDetailButtons = document.querySelectorAll(".item-detail-button");

itemDetailButtons.forEach((btn) => {
  btn.onclick = (e) => {
    itemDetailModal.style.display = "flex";
    e.preventDefault();
  };
});

// Klik tombol clos modal
document.querySelector(".modal .close-icon").onclick = (e) => {
  itemDetailModal.style.display = "none";
  e.preventDefault();
};

// Klik di luar modal
window.onclick = (e) => {
  if (e.target === itemDetailModal) {
    itemDetailModal.style.display = "none";
  }
};
