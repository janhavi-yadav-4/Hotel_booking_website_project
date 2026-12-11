document.addEventListener("DOMContentLoaded", function () {

    // Hotel Search
    const searchForm = document.getElementById("hotelSearch");

    if (searchForm) {

        const cityFilter = document.getElementById("cityFilter");

        // Home page se selected city receive karna
        const params = new URLSearchParams(window.location.search);
        const selectedCity = params.get("city");

        if (selectedCity) {
            cityFilter.value = selectedCity;
        }

        function filterHotels() {

            const city = cityFilter.value.toLowerCase();
            let count = 0;

            document.querySelectorAll(".hotel-card").forEach(function(card) {

                const show = city === "all" || card.dataset.city === city;

                card.classList.toggle("hidden", !show);

                if (show) {
                    count++;
                }
            });

            document.getElementById("noResults")
                .classList.toggle("hidden", count !== 0);
        }

        searchForm.addEventListener("submit", function(event) {
            event.preventDefault();
            filterHotels();
        });

        if (selectedCity) {
            filterHotels();
        }
    }

    // Suggestions Form
    const suggestionForm = document.getElementById("suggestionForm");

    if (suggestionForm) {

        suggestionForm.addEventListener("submit", function(event) {

            event.preventDefault();

            document.getElementById("thanks")
                .classList.remove("hidden");

            suggestionForm.reset();
        });
    }
});