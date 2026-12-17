// Select main elements from the page
const filterTabs = document.querySelectorAll(".filter-tab");
const navFilterLinks = document.querySelectorAll("[data-nav-filter]");
const propertyCards = document.querySelectorAll(".property-card");
const emptyMessage = document.getElementById("emptyMessage");

const searchForm = document.getElementById("searchForm");
const locationInput = document.getElementById("locationInput");
const typeSelect = document.getElementById("typeSelect");
const budgetSelect = document.getElementById("budgetSelect");

// 1. FILTER BY "ALL LISTINGS" / "FOR SALE" / "FOR RENT" TABS
function filterByStatus(status) {
  let visibleCount = 0;

  // Update active button styling
  filterTabs.forEach((tab) => {
    tab.classList.toggle("active", tab.dataset.filter === status);
  });

  // Show or hide matching cards
  propertyCards.forEach((card) => {
    const matches = status === "all" || card.dataset.status === status;
    card.style.display = matches ? "block" : "none";
    if (matches) visibleCount++;
  });

  emptyMessage.hidden = visibleCount > 0;
}

filterTabs.forEach((tab) => {
  tab.addEventListener("click", () => {
    filterByStatus(tab.dataset.filter);
  });
});

// Connect top navbar "For Sale" & "For Rent" links to the same filter
navFilterLinks.forEach((link) => {
  link.addEventListener("click", () => {
    filterByStatus(link.dataset.navFilter);
  });
});

// 2. HERO SEARCH BAR FILTERING
searchForm.addEventListener("submit", (event) => {
  event.preventDefault();

  const query = locationInput.value.trim().toLowerCase();
  const selectedType = typeSelect.value;
  const selectedBudget = budgetSelect.value;
  let visibleCount = 0;

  // Reset tab highlight to "All Listings"
  filterTabs.forEach((tab) => {
    tab.classList.toggle("active", tab.dataset.filter === "all");
  });

  propertyCards.forEach((card) => {
    const location = card.dataset.location.toLowerCase();
    const title = card.dataset.title.toLowerCase();
    const type = card.dataset.type;
    const status = card.dataset.status;
    const price = Number(card.dataset.price);

    const matchesLocation = !query || location.includes(query) || title.includes(query);
    const matchesType = selectedType === "all" || type === selectedType;

    let matchesBudget = true;
    if (selectedBudget === "rent-under-15k") {
      matchesBudget = status === "rent" && price < 15000;
    } else if (selectedBudget === "sale-under-25m") {
      matchesBudget = status === "sale" && price < 2500000;
    } else if (selectedBudget === "sale-over-25m") {
      matchesBudget = status === "sale" && price >= 2500000;
    }

    const showCard = matchesLocation && matchesType && matchesBudget;
    card.style.display = showCard ? "block" : "none";
    if (showCard) visibleCount++;
  });

  emptyMessage.hidden = visibleCount > 0;
  document.getElementById("listings").scrollIntoView({ behavior: "smooth" });
});

// 3. FAVORITE HEART ICON TOGGLE
const favButtons = document.querySelectorAll(".fav-btn");

favButtons.forEach((btn) => {
  btn.addEventListener("click", () => {
    btn.classList.toggle("saved");
    btn.textContent = btn.classList.contains("saved") ? "♥" : "♡";
  });
});

// 4. "VIEW DETAILS" POPUP MODAL
const modal = document.getElementById("propertyModal");
const closeModalBtn = document.getElementById("closeModal");
const bookViewingBtn = document.getElementById("bookViewingBtn");

document.querySelectorAll(".view-details-btn").forEach((btn) => {
  btn.addEventListener("click", () => {
    const card = btn.closest(".property-card");
    const imgSrc = card.querySelector("img").src;

    document.getElementById("modalImg").src = imgSrc;
    document.getElementById("modalTag").textContent = card.dataset.tag;
    document.getElementById("modalTitle").textContent = card.dataset.title;
    document.getElementById("modalLocation").textContent = "📍 " + card.dataset.location;
    document.getElementById("modalPrice").textContent = card.dataset.displayPrice;
    document.getElementById("modalSpecs").textContent = card.dataset.specs;
    document.getElementById("modalDesc").textContent = card.dataset.desc;

    modal.hidden = false;
  });
});

closeModalBtn.addEventListener("click", () => {
  modal.hidden = true;
});

modal.addEventListener("click", (event) => {
  if (event.target === modal) modal.hidden = true;
});

bookViewingBtn.addEventListener("click", () => {
  const title = document.getElementById("modalTitle").textContent;
  alert(`Private viewing request sent for ${title}. A HorizonEstate advisor will contact you shortly.`);
  modal.hidden = true;
});