
// Automatically update copyright year

const yearElements = document.querySelectorAll(".current-year");

yearElements.forEach(function (element) {
    element.textContent = new Date().getFullYear();
});

// Book Search and Genre Filter

const bookSearch = document.getElementById("book-search");
const genreFilter = document.getElementById("genre-filter");
const clearFilters = document.getElementById("clear-filters");

const bookCards = document.querySelectorAll(".explore-card");
const resultCount = document.getElementById("result-count");
const noResults = document.getElementById("no-results");

if (bookSearch && genreFilter) {

    document.querySelector(".search-panel").hidden = false;

    function filterBooks() {

        const searchText = bookSearch.value.toLowerCase().trim();
        const selectedGenre = genreFilter.value;

        let visibleCount = 0;

        bookCards.forEach(function (card) {

            const title = card.querySelector("h3").textContent.toLowerCase();

            const author = card.querySelector(".author").textContent.toLowerCase();

            const bookGenre = card.dataset.genre;

            const matchesSearch =
                title.includes(searchText) ||
                author.includes(searchText);

            const matchesGenre =
                selectedGenre === "all" ||
                bookGenre === selectedGenre;

            const isVisible = matchesSearch && matchesGenre;

            card.hidden = !isVisible;

            if (isVisible) {
                visibleCount++;
            }

        });

        resultCount.textContent =
            visibleCount + (visibleCount === 1
                ? " book found"
                : " books found");

        noResults.hidden = visibleCount !== 0;
    }

    bookSearch.addEventListener("input", filterBooks);

    genreFilter.addEventListener("change", filterBooks);


    // Clear Search and Filters

    clearFilters.addEventListener("click", function () {

        bookSearch.value = "";
        genreFilter.value = "all";

        filterBooks();

        bookSearch.focus();
    });


    // Receive Selected Genre from Homepage

    const params = new URLSearchParams(window.location.search);

    const selectedGenre = params.get("genre");

    const validGenres = [
        "fantasy",
        "mystery",
        "romance",
        "self-help"
    ];

    if (validGenres.includes(selectedGenre)) {
        genreFilter.value = selectedGenre;
    }

    filterBooks();
}

// Reading Checklist

const readingTasks = document.querySelectorAll(".reading-task");
const readingProgress = document.getElementById("reading-progress");
const progressText = document.getElementById("progress-text");
const readingMessage = document.getElementById("reading-message");
const resetChecklist = document.getElementById("reset-checklist");

if (readingTasks.length > 0 && readingProgress) {

    function updateReadingProgress() {

        let completed = 0;

        readingTasks.forEach(function (task) {

            if (task.checked) {
                completed++;
            }

        });

        readingProgress.value = completed;
        readingProgress.max = readingTasks.length;

        progressText.textContent =
            completed + " of " + readingTasks.length + " completed";

        if (completed === readingTasks.length) {

            readingMessage.textContent =
                "Great job! You completed your reading checklist.";

        } else if (completed > 0) {

            readingMessage.textContent =
                "Keep going. Every page counts!";

        } else {

            readingMessage.textContent =
                "Every page counts!";

        }
    }

    readingTasks.forEach(function (task) {

        task.addEventListener("change", updateReadingProgress);

    });


    // Reset the Reading Checklist

    resetChecklist.addEventListener("click", function () {

        readingTasks.forEach(function (task) {

            task.checked = false;

        });

        updateReadingProgress();

    });

    updateReadingProgress();
}
