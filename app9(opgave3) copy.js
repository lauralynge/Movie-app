"use strict";

document.addEventListener("DOMContentLoaded", initApp);

// Hovedfunktion
function initApp() {
  console.log("🚀 APP9 OPGAVE3 STARTER!");
  console.log("Movie App kører! 🎬");
  console.log("Vi har", allMovies.length, "film i databasen");

  // Test displayMovieInfo funktionen
  console.log("Eksempel på film info:");
  allMovies.forEach((movie) => {
    console.log(displayMovieInfo(movie));
  });

  // ========== DOM MANIPULATION ==========
  // Find HTML elements by their id (like your project)
  const testSection = document.querySelector("#test-section");
  const movieListContainer = document.querySelector("#movie-list");

  console.log("Found test section:", testSection);
  console.log("Found movie list container:", movieListContainer);

  // Test at vi kan ændre indhold
  if (testSection) {
    testSection.innerHTML = "<p>JavaScript har ændret denne tekst! 🎉</p>";
    console.log("✅ Test section opdateret!");
  }

  if (movieListContainer) {
    // Vis film i HTML
    let movieHTML = "";
    allMovies.forEach((movie) => {
      movieHTML += `
        <div class="movie-item">
          <h3>${movie.title}</h3>
          <p>År: ${movie.year} | Rating: ⭐ ${movie.rating}</p>
          <p>Genre: ${movie.genre.join(", ")}</p>
        </div>
      `;
    });
    movieListContainer.innerHTML = movieHTML;
    console.log("✅ Film liste opdateret i HTML!");
  }

  console.log("✅ APP9 OPGAVE3 FÆRDIG!");
}

// === Movie Database ===
const allMovies = [
  {
    id: 1,
    title: "The Matrix",
    year: 1999,
    rating: 8.7,
    genre: ["Action", "Sci-Fi"],
  },
  {
    id: 2,
    title: "Inception",
    year: 2010,
    rating: 8.8,
    genre: ["Action", "Thriller"],
  },
  {
    id: 3,
    title: "The Dark Knight",
    year: 2008,
    rating: 9.0,
    genre: ["Action", "Crime"],
  },
  {
    id: 4,
    title: "Interstellar",
    year: 2014,
    rating: 8.6,
    genre: ["Adventure", "Drama", "Sci-Fi"],
  },
  {
    id: 5,
    title: "Fight Club",
    year: 1999,
    rating: 8.8,
    genre: ["Drama"],
  },
  {
    id: 6,
    title: "Pulp Fiction",
    year: 1994,
    rating: 8.9,
    genre: ["Crime", "Drama"],
  },
];

// === Genbrugelige funktioner fra Opgave 2 ===
// Vi tager vores favorit-funktion med os!
function displayMovieInfo(movie) {
  return `🎬 ${movie.title} (${movie.year}) - Rating: ⭐ ${movie.rating}`;
}
