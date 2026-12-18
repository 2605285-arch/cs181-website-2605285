
// =====================================
// STUDENT RECIPE HUB
// JavaScript Functionality
// =====================================


// 1. RECIPE SEARCH FUNCTION

const searchInput = document.getElementById("searchInput");

const categoryFilter = document.getElementById("categoryFilter");

const recipeCards = document.querySelectorAll(".recipe-card");


function filterRecipes() {

    const searchText = searchInput
        ? searchInput.value.toLowerCase()
        : "";

    const selectedCategory = categoryFilter
        ? categoryFilter.value
        : "all";

    recipeCards.forEach(function(card) {

        const recipeName = card.textContent.toLowerCase();

        const recipeCategory = card.dataset.category;

        const matchesSearch = recipeName.includes(searchText);

        const matchesCategory =
            selectedCategory === "all" ||
            recipeCategory === selectedCategory;

        if (matchesSearch && matchesCategory) {

            card.style.display = "block";

        } else {

            card.style.display = "none";

        }

    });

}


// Activate Search

if (searchInput) {

    searchInput.addEventListener("input", filterRecipes);

}


// Activate Category Filter

if (categoryFilter) {

    categoryFilter.addEventListener("change", filterRecipes);

}


// 2. DARK MODE FUNCTION

const darkModeBtn = document.getElementById("darkModeBtn");

if (darkModeBtn) {

    darkModeBtn.addEventListener("click", function() {

        document.body.classList.toggle("dark-mode");

        if (document.body.classList.contains("dark-mode")) {

            darkModeBtn.textContent = "Light Mode";

        } else {

            darkModeBtn.textContent = "Dark Mode";

        }

    });

}


// 3. MOBILE NAVIGATION MENU

const menuBtn = document.getElementById("menuBtn");

const navLinks = document.querySelector(".nav-links");

if (menuBtn && navLinks) {

    menuBtn.addEventListener("click", function() {

        navLinks.classList.toggle("active");

    });

}
