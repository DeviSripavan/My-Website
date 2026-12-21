
```javascript
// Movie search
const search = document.getElementById("search");
const cards = document.querySelectorAll(".movie-card");

search.addEventListener("input", function () {
    const value = search.value.toLowerCase();

    cards.forEach(function (card) {
        const movieName = card.querySelector("h3").textContent.toLowerCase();

        card.style.display = movieName.includes(value)
            ? "block"
            : "none";
    });
});

// Open trailer search
function trailer(url) {
    window.open(url, "_blank");
}
```

