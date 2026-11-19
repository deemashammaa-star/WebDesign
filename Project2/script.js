

const yearElements = document.querySelectorAll(".current-year");

yearElements.forEach(function (element) {
    element.textContent = new Date().getFullYear();
});



const searchInput = document.getElementById("resource-search");
const categoryFilter = document.getElementById("category-filter");
const resourceCards = document.querySelectorAll(".listing-card");
const resultCount = document.getElementById("result-count");
const noResults = document.getElementById("no-results");


if (searchInput && categoryFilter) {

    document.querySelector(".search-panel").hidden = false;

    function filterResources() {

        const searchText = searchInput.value.toLowerCase().trim();
        const selectedCategory = categoryFilter.value;

        let visibleCount = 0;

        resourceCards.forEach(function (card) {

            const cardText = card.textContent.toLowerCase();
            const cardCategory = card.dataset.category;

            const matchesSearch = cardText.includes(searchText);

            const matchesCategory =
                selectedCategory === "all" ||
                cardCategory === selectedCategory;

            const isVisible = matchesSearch && matchesCategory;

            card.hidden = !isVisible;

            if (isVisible) {
                visibleCount++;
            }

        });

        resultCount.textContent =
            visibleCount + (visibleCount === 1
                ? " resource found"
                : " resources found");

        noResults.hidden = visibleCount !== 0;
    }

    searchInput.addEventListener("input", filterResources);

    categoryFilter.addEventListener("change", filterResources);



    const params = new URLSearchParams(window.location.search);
    const initialCategory = params.get("category");

    const validCategories = [
        "housing",
        "food",
        "healthcare",
        "transportation",
        "utilities",
        "expenses"
    ];

    if (validCategories.includes(initialCategory)) {
        categoryFilter.value = initialCategory;
    }

    filterResources();
}


if (typeof lucide !== "undefined") {
    lucide.createIcons();
}