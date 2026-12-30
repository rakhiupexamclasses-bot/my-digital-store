
document.addEventListener("DOMContentLoaded", function () {
  const searchInput = document.getElementById("search");
  const cards = document.querySelectorAll(".app-card");

  // Search apps
  if (searchInput) {
    searchInput.addEventListener("input", function () {
      const query = searchInput.value.toLowerCase().trim();

      cards.forEach(function (card) {
        card.style.display =
          card.innerText.toLowerCase().includes(query) ? "flex" : "none";
      });
    });
  }

  // Category selection
  document.querySelectorAll(".categories button").forEach(function (button) {
    button.addEventListener("click", function () {
      const category = button.textContent.trim().toLowerCase();

      document.querySelectorAll(".categories button").forEach(function (item) {
        item.classList.remove("active");
      });

      button.classList.add("active");

      cards.forEach(function (card) {
        const text = card.innerText.toLowerCase();
        card.style.display =
          category === "all" || text.includes(category) ? "flex" : "none";
      });
    });
  });

  // Bottom navigation
  document.querySelectorAll(".bottom-nav button").forEach(function (button) {
    button.addEventListener("click", function () {
      document.querySelectorAll(".bottom-nav button").forEach(function (item) {
        item.classList.remove("active");
      });

      button.classList.add("active");
    });
  });
});
