const results = document.getElementById("results");
const categoryFilter = document.getElementById("categoryFilter");
const budgetFilter = document.getElementById("budgetFilter");
const vibeFilter = document.getElementById("vibeFilter");
const resetBtn = document.getElementById("resetBtn");
const surpriseBtn = document.getElementById("surpriseBtn");
const searchInput = document.getElementById("searchInput");
const resultCount = document.getElementById("resultCount");
let favorites = JSON.parse(localStorage.getItem("favorites")) || [];
let ratings = JSON.parse(localStorage.getItem("ratings")) || {};
const allPlacesTab = document.getElementById("allPlacesTab");
const favoritesTab = document.getElementById("favoritesTab");
const ratedTab = document.getElementById("ratedTab");
const myPlacesTab = document.getElementById("myPlacesTab");
const myPlacesPage = document.getElementById("myPlacesPage");
const favoritePlacesList = document.getElementById("favoritePlacesList");
const ratedPlacesList = document.getElementById("ratedPlacesList");

function getCategoryIcon(category) {
  if (category === "meal") return "🍽️";
  if (category === "study") return "📚";
  if (category === "activity") return "🌿";
  if (category === "event") return "🎉";
  return "📍";
}

function displayPlaces(placeList) {
  results.innerHTML = "";

  if (typeof resultCount !== "undefined") {
    resultCount.textContent = `Showing ${placeList.length} place${placeList.length === 1 ? "" : "s"}`;
  }

  if (placeList.length === 0) {
    results.innerHTML = "<p>No matching places found.</p>";
    return;
  }

  placeList.forEach(place => {
    const card = document.createElement("div");
    card.classList.add("card");

    const isFavorite = favorites.includes(place.name);

    card.innerHTML = `
      <h3>${getCategoryIcon(place.category)} ${place.name}</h3>
      <p>${place.description}</p>
      <div class="tag">${place.category}</div>
      <div class="tag">${place.budget}</div>
      <div class="tag">${place.vibe}</div>
      <p><strong>Distance:</strong> ${place.distance}</p>
      <a href="https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(place.name + ' San Francisco')}" target="_blank">View Map</a>
      <br><br>
      <button class="favorite-btn" data-name="${place.name}">
        ${isFavorite ? "★ Saved" : "☆ Save Favorite"}
      </button>

      <div class="rating-section">
        <p><strong>Your Rating:</strong> ${ratings[place.name] || "Not rated yet"}</p>
        <button class="rating-btn" data-name="${place.name}" data-rating="1">1⭐</button>
        <button class="rating-btn" data-name="${place.name}" data-rating="2">2⭐</button>
        <button class="rating-btn" data-name="${place.name}" data-rating="3">3⭐</button>
        <button class="rating-btn" data-name="${place.name}" data-rating="4">4⭐</button>
        <button class="rating-btn" data-name="${place.name}" data-rating="5">5⭐</button>
      </div>
    `;

    results.appendChild(card);
  });

  addFavoriteButtonEvents();
  addRatingButtonEvents();
}

function addRatingButtonEvents() {
  const ratingButtons = document.querySelectorAll(".rating-btn");

  ratingButtons.forEach(button => {
    button.addEventListener("click", () => {
      const placeName = button.getAttribute("data-name");
      const rating = button.getAttribute("data-rating");

      ratings[placeName] = rating + "⭐";
      localStorage.setItem("ratings", JSON.stringify(ratings));

      filterPlaces();
    });
  });
}

function addFavoriteButtonEvents() {
  const favoriteButtons = document.querySelectorAll(".favorite-btn");

  favoriteButtons.forEach(button => {
    button.addEventListener("click", () => {
      const placeName = button.getAttribute("data-name");

      if (favorites.includes(placeName)) {
        favorites = favorites.filter(name => name !== placeName);
      } else {
        favorites.push(placeName);
      }

      localStorage.setItem("favorites", JSON.stringify(favorites));
      filterPlaces();
    });
  });
}

function filterPlaces() {
  const selectedCategory = categoryFilter.value;
  const selectedBudget = budgetFilter.value;
  const selectedVibe = vibeFilter.value;
  const searchText = searchInput.value.toLowerCase();

  const filtered = places.filter(place => {
    const matchesCategory = selectedCategory === "all" || place.category === selectedCategory;
    const matchesBudget = selectedBudget === "all" || place.budget === selectedBudget;
    const matchesVibe = selectedVibe === "all" || place.vibe === selectedVibe;

    const matchesSearch =
      place.name.toLowerCase().includes(searchText) ||
      place.description.toLowerCase().includes(searchText);

    return matchesCategory && matchesBudget && matchesVibe && matchesSearch;
  });

  displayPlaces(filtered);
}

categoryFilter.addEventListener("change", filterPlaces);
budgetFilter.addEventListener("change", filterPlaces);
vibeFilter.addEventListener("change", filterPlaces);

searchInput.addEventListener("input", filterPlaces);

resetBtn.addEventListener("click", () => {
  // reset filters
  categoryFilter.value = "all";
  budgetFilter.value = "all";
  vibeFilter.value = "all";
  searchInput.value = "";

  // clear favorites + ratings
  favorites = [];
  ratings = {};

  // clear localStorage
  localStorage.removeItem("favorites");
  localStorage.removeItem("ratings");

  // go back to main page
  showMainResults();

  // reload all places
  displayPlaces(places);
});
surpriseBtn.addEventListener("click", () => {
  const selectedCategory = categoryFilter.value;
  const selectedBudget = budgetFilter.value;
  const selectedVibe = vibeFilter.value;

  const filtered = places.filter(place => {
    const matchesCategory = selectedCategory === "all" || place.category === selectedCategory;
    const matchesBudget = selectedBudget === "all" || place.budget === selectedBudget;
    const matchesVibe = selectedVibe === "all" || place.vibe === selectedVibe;

    return matchesCategory && matchesBudget && matchesVibe;
  });

  if (filtered.length === 0) {
    results.innerHTML = "<p>No matching places found for a surprise result.</p>";
    return;
  }

  const randomIndex = Math.floor(Math.random() * filtered.length);
  displayPlaces([filtered[randomIndex]]);
});

function showMainResults() {
  myPlacesPage.classList.add("hidden");
  resultCount.style.display = "block";
  results.style.display = "grid";
}

function showMyPlacesPage() {
  myPlacesPage.classList.remove("hidden");
  resultCount.style.display = "none";
  results.style.display = "none";

  const favoritePlaces = places.filter(place => favorites.includes(place.name));
  const ratedPlaces = places.filter(place => ratings[place.name]);

  favoritePlacesList.innerHTML = "";
  ratedPlacesList.innerHTML = "";

  if (favoritePlaces.length === 0) {
    favoritePlacesList.innerHTML = "<p>No favorites yet.</p>";
  } else {
    favoritePlaces.forEach(place => {
      favoritePlacesList.innerHTML += `
        <div class="card">
          <h3>${getCategoryIcon(place.category)} ${place.name}</h3>
          <p>${place.description}</p>
          <p><strong>Saved:</strong> ★ Favorite</p>
        </div>
      `;
    });
  }

  if (ratedPlaces.length === 0) {
    ratedPlacesList.innerHTML = "<p>No rated places yet.</p>";
  } else {
    ratedPlaces.forEach(place => {
      ratedPlacesList.innerHTML += `
        <div class="card">
          <h3>${getCategoryIcon(place.category)} ${place.name}</h3>
          <p>${place.description}</p>
          <p><strong>Your Rating:</strong> ${ratings[place.name]}</p>
        </div>
      `;
    });
  }
}

function showMainResults() {
  myPlacesPage.classList.add("hidden");
  resultCount.style.display = "block";
  results.style.display = "grid";
}

function showMyPlacesPage() {
  myPlacesPage.classList.remove("hidden");
  resultCount.style.display = "none";
  results.style.display = "none";

  const favoritePlaces = places.filter(place => favorites.includes(place.name));
  const ratedPlaces = places.filter(place => ratings[place.name]);

  favoritePlacesList.innerHTML = "";
  ratedPlacesList.innerHTML = "";

  if (favoritePlaces.length === 0) {
    favoritePlacesList.innerHTML = "<p>No favorites yet.</p>";
  } else {
    favoritePlaces.forEach(place => {
      favoritePlacesList.innerHTML += `
        <div class="card">
          <h3>${getCategoryIcon(place.category)} ${place.name}</h3>
          <p>${place.description}</p>
          <p><strong>Saved:</strong> ★ Favorite</p>
        </div>
      `;
    });
  }

  if (ratedPlaces.length === 0) {
    ratedPlacesList.innerHTML = "<p>No rated places yet.</p>";
  } else {
    ratedPlaces.forEach(place => {
      ratedPlacesList.innerHTML += `
        <div class="card">
          <h3>${getCategoryIcon(place.category)} ${place.name}</h3>
          <p>${place.description}</p>
          <p><strong>Your Rating:</strong> ${ratings[place.name]}</p>
        </div>
      `;
    });
  }
}

allPlacesTab.addEventListener("click", () => {
  showMainResults();
  displayPlaces(places);
});

favoritesTab.addEventListener("click", () => {
  showMainResults();
  const favoritePlaces = places.filter(place => favorites.includes(place.name));
  displayPlaces(favoritePlaces);
});

ratedTab.addEventListener("click", () => {
  showMainResults();
  const ratedPlaces = places.filter(place => ratings[place.name]);
  displayPlaces(ratedPlaces);
});

myPlacesTab.addEventListener("click", () => {
  showMyPlacesPage();
});

showMainResults();
displayPlaces(places);