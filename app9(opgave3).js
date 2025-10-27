"use strict";

document.addEventListener("DOMContentLoaded", initApp);

// === Movie Database ===
const allMovies = [
  { title: "The Matrix", year: 1999, rating: 8.7, genre: ["Action", "Sci-Fi"] },
  {
    title: "Inception",
    year: 2010,
    rating: 8.8,
    genre: ["Action", "Thriller"],
  },
  {
    title: "The Dark Knight",
    year: 2008,
    rating: 9.0,
    genre: ["Action", "Crime"],
  },
];

// === Genbrugelige funktioner fra Opgave 2 ===
// Vi tager vores favorit-funktion med os!
function displayMovieInfo(movie) {
  return `🎬 ${movie.title} (${movie.year}) - Rating: ⭐ ${movie.rating}`;
}

// Hovedfunktion
function initApp() {
  console.log("Movie App kører! 🎬");
  console.log("Vi har", allMovies.length, "film i databasen");

  // ========== DOM MANIPULATION ==========

  // Find HTML elements by their id (like your project)
  const testSection = document.querySelector("#test-section");
  const movieListContainer = document.querySelector("#movie-list");

  console.log("Found test section:", testSection);
  console.log("Found movie list container:", movieListContainer);

  // Prøv denne simple ændring først
  testSection.innerHTML = "Ny tekst fra JavaScript!";

  // Vi kan også indsætte HTML-tags
  // Ændr begge elementer
  testSection.innerHTML = "<p>🎉 JavaScript har overtaget kontrollen!</p>";
  movieListContainer.innerHTML = "<p>📽️ Her vil filminfo komme...</p>";

  // STEP 5
  // Hent den første film fra vores array
  const selectedMovie = allMovies[0];
  console.log("selectedMovie:", selectedMovie);

  // Byg mere komplet HTML
  const movieHTML = `
  <div>
    <h3>🎬 Featured Movie</h3>
    <p><strong>Title:</strong> ${selectedMovie.title}</p>
    <p><strong>Year:</strong> ${selectedMovie.year}</p>
    <p><strong>Rating:</strong> ⭐ ${selectedMovie.rating}/10</p>
  </div>
`;
  movieListContainer.innerHTML = movieHTML;

  // Start med at rydde op
  movieListContainer.innerHTML = "<h3>🎬 All Movies</h3>";

  // Vælg første film // FØRSTE FILM
  const firstMovie = allMovies[0];

  // Byg HTML for den film
  const firstMovieHTML = `
  <article class="movie-card">
    <h4>${firstMovie.title}</h4>
    <p>Year: ${firstMovie.year}</p>
  </article>
`;
  // TILFØJ (overskriver IKKE)
  movieListContainer.insertAdjacentHTML("beforeend", firstMovieHTML);

  // Vælg anden film // ANDEN FILM
  const secondMovie = allMovies[1];

  // Byg HTML for den anden film
  const secondMovieHTML = `
  <article class="movie-card">
    <h4>${secondMovie.title}</h4>
    <p>Year: ${secondMovie.year}</p>
  </article>
`;

  // TILFØJ den anden film - bemærk den overskriver IKKE den første!
  movieListContainer.insertAdjacentHTML("beforeend", secondMovieHTML);
}
