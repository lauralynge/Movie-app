"use strict";

window.addEventListener("load", initApp);

// STEP 2
function initApp() {
  // Function that takes a movie object as parameter (like your displayMovie function)
  function displayMovieInfo(movie) {
    const movieInfo = `🎬 ${movie.title} (${movie.year}) - Rating: ⭐ ${movie.rating}`;
    return movieInfo;
  }

  // Now we can reuse this for any movie!
  const testMovie = {
    id: 1,
    title: "The Matrix",
    year: 1999,
    rating: 8.7,
    genre: ["Action", "Sci-Fi"],
  };

  console.log(displayMovieInfo(testMovie));

  // STEP 3
  // Funktion der henter film titel
  function getMovieTitle(movieObject) {
    return movieObject.title;
  }

  // Funktion der henter film år
  function getMovieYear(movieObject) {
    return movieObject.year;
  }

  // Funktion der beregner film alder
  function getMovieAge(movieObject) {
    const currentYear = 2025;
    return currentYear - movieObject.year;
  }

  // Test funktionerne
  console.log("Film titel:", getMovieTitle(testMovie));
  console.log("Film år:", getMovieYear(testMovie));
  console.log("Film alder:", getMovieAge(testMovie), "år");

  // STEP 4

  // Vores film database
  const allMovies = [
    {
      id: 1,
      title: "The Matrix",
      year: 1999,
      genre: ["Action", "Sci-Fi"],
      rating: 8.7,
    },
    {
      id: 2,
      title: "Inception",
      year: 2010,
      genre: ["Action", "Sci-Fi", "Thriller"],
      rating: 8.8,
    },
    {
      id: 3,
      title: "Interstellar",
      year: 2014,
      genre: ["Adventure", "Drama", "Sci-Fi"],
      rating: 8.6,
    },
    {
      id: 4,
      title: "The Dark Knight",
      year: 2008,
      genre: ["Action", "Crime", "Drama"],
      rating: 9.0,
    },
    {
      id: 6,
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

  // Function that displays all movies nicely
  function displayAllMovies(movieArray) {
    console.log("\n=== ALLE FILM ===");
    for (const movie of movieArray) {
      console.log(displayMovieInfo(movie)); // Genbruger vores funktion!
    }
  }

  // Test funktionen med vores film database
  displayAllMovies(allMovies);
}
