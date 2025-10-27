"use strict";

document.addEventListener("DOMContentLoaded", initApp);

// Vores film database
const allMovies = [
  {
    title: "The Matrix",
    year: 1999,
    genre: ["Action", "Sci-Fi"],
    rating: 8.7,
    description: "A computer programmer discovers a mysterious world...",
  },
  {
    title: "Inception",
    year: 2010,
    genre: ["Action", "Sci-Fi", "Thriller"],
    rating: 8.8,
  },
  {
    title: "Interstellar",
    year: 2014,
    genre: ["Adventure", "Drama", "Sci-Fi"],
    rating: 8.6,
  },
  {
    title: "The Dark Knight",
    year: 2008,
    genre: ["Action", "Crime", "Drama"],
    rating: 9.0,
  },
  {
    title: "Fight Club",
    year: 1999,
    genre: ["Drama"],
    rating: 8.8,
  },
  {
    title: "Pulp Fiction",
    year: 1994,
    rating: 8.9,
    genre: ["Crime", "Drama"],
  },
];

function initApp() {
  console.log("Movie App kører! 🎬");
  console.log("Vi har", allMovies.length, "film i databasen");

  // Find HTML elements by their id (like your project)
  const movieListContainer = document.querySelector("#movie-list");
  console.log("Found movie list container:", movieListContainer);

  const testSection = document.querySelector("#test-section");
  testSection.innerHTML = "Ny tekst fra JavaScript!";

  // Husk fra Opgave 2: Vi lavede denne funktion:
  function displayMovieInfo(movie) {
    return `🎬 ${movie.title} (${movie.year}) - Rating: ⭐ ${movie.rating}`;
  }

  // Ny hjælpefunktion til genre
  function formatGenres(genreArray) {
    return genreArray.join(" • ");
  }

  // Funktion der bygger et komplet filmkort
  function createMovieCard(movie) {
    const movieDescription = displayMovieInfo(movie);
    const genres = formatGenres(movie.genre);

    return `
    <article class="movie-card">
      <p class="movie-title">${movieDescription}</p>
      <p class="movie-genres"><strong>Genres:</strong> ${genres}</p>
    </article>
  `;
  }

  // displayAllMovies med funktioner
  function displayAllMovies() {
    movieListContainer.innerHTML = "<h2>🎬 All Movies</h2>";

    // Loop gennem alle film
    for (const movie of allMovies) {
      movieListContainer.insertAdjacentHTML(
        "beforeend",
        createMovieCard(movie)
      );
    }
  }
  // Kald funktionen for at vise alle film
  displayAllMovies();
}
