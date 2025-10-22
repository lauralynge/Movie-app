"use strict"; // Enable strict mode for better error checking

// #0: Start app når DOM er loaded (hele HTML siden er færdig med at indlæse)
document.addEventListener("DOMContentLoaded", initApp);

// #1: Initialize the app
function initApp() {
  console.log("Movie App kører! 🎬");

  // En array der indeholder movie objekter
  const allMovies = [
    {
      id: 1,
      title: "The Matrix",
      year: 1999,
      rating: 8.7,
      genre: ["Action", "Sci-Fi"],
      actors: ["Keanu Reeves", "Laurence Fishburne"],
      image: "matrix.jpg",
      description: "A computer programmer discovers a mysterious world...",
    },
    {
      id: 2,
      title: "Inception",
      year: 2010,
      rating: 8.8,
      genre: ["Action", "Sci-Fi", "Thriller"],
      actors: ["Leonardo DiCaprio", "Joseph Gordon-Levitt"],
      image: "inception.jpg",
      description: "A thief who steals corporate secrets through...",
    },
  ];

  // Lav en pæn udskrift af første film
  const movie = allMovies[0];
  const movieInfo = `
🎬 ${movie.title} (${movie.year})
🎭 Genre: ${movie.genre.join(", ")}
👤 Instruktør: ${movie.director}
⭐ Rating: ${movie.rating}
👥 Skuespillere: ${movie.actors.join(", ")}
📝 ${movie.description}
`;

  console.log(movieInfo);

  // Lav en pæn udskrift af anden film
  const movie2 = allMovies[1];
  const movie2Info = `
🎬 ${movie2.title} (${movie2.year})
🎭 Genre: ${movie2.genre.join(", ")}
👤 Instruktør: ${movie2.director}
⭐ Rating: ${movie2.rating}
👥 Skuespillere: ${movie2.actors.join(", ")}
📝 ${movie2.description}
`;

  console.log(movie2Info);

  // Loop through all movies
  for (const movie of allMovies) {
    console.log(`🎬 ${movie.title} (${movie.year})`);
    console.log(`⭐ Rating: ${movie.rating}`);
    console.log(`🎭 Genre: ${movie.genre[0]}`);
    console.log("---");
  }
}
