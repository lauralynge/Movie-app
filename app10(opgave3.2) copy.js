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

  // Lav en funktion der hedder displayAllMovies
  function displayAllMovies() {
    movieListContainer.innerHTML = "<h2>🎬 All Movies</h2>";

    // Loop gennem alle film
    for (const movie of allMovies) {
      // Byg HTML for denne film
      const movieHTML = `
      <article class="movie-card">
        <h3>${movie.title}</h3>
        <p><strong>Year:</strong> ${movie.year}</p>
        <p><strong>Rating:</strong> ⭐ ${movie.rating}/10</p>
        <p><strong>Genre:</strong> ${movie.genre[0]}</p>
      </article>
    `;

      // Tilføj HTML til siden
      movieListContainer.insertAdjacentHTML("beforeend", movieHTML);
    }
  }
  // Kald funktionen for at vise alle film
  displayAllMovies();
}
