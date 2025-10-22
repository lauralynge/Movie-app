"use strict"; // Enable strict mode for better error checking

// #0: Start app når DOM er loaded (hele HTML siden er færdig med at indlæse)
document.addEventListener("DOMContentLoaded", initApp);

// #1: Initialize the app
function initApp() {
  console.log("Movie App kører! 🎬");

  // Her skal vi tilføje den nye kode med objekter

  // Start med vores basis movie objekt
  const movie = {
    id: 2,
    title: "The Matrix",
    year: 1999,
    director: "Wachowski Sisters",
    rating: 8.7,
    inTheaters: true,
    genres: ["Action", "Sci-Fi"], // Array af genres
    stars: ["Keanu Reeves", " Laurence Fishburne", " Carrie-Anne Moss"], // Array af skuespillere
  };

  console.log("Complete movie object:", movie);

  // Get specific properties with dot notation
  console.log("Movie ID:", movie.id);
  console.log("Title:", movie.title);
  console.log("Release year:", movie.year);
  console.log("Rating:", movie.rating);
  console.log("First genre:", movie.genres[0]);
  console.log("Director:", movie.director);
  console.log("First actor:", movie.stars[0]);

  // Vi kan tilføje nyt data til eksisterende objekter
  movie.watched = false;
  movie.review = "Fantastisk film!";

  console.log("Er filmen set?", movie.watched);
  console.log("Anmeldelse:", movie.review);

  // Vi kan også ændre data der allerede findes
  console.log("Gammel rating:", movie.rating);

  movie.rating = 9.0; // Opgraderet!
  movie.watched = true; // Nu har vi set den!

  console.log("Ny rating:", movie.rating);
  console.log("Nu er den set:", movie.watched);

  // Lav en flot beskrivelse med objektdata
  const movieDescription = `
🎬 ${movie.title} (${movie.year})
⭐ Rating: ${movie.rating}/10  
🎭 First genre: ${movie.genres[0]}
👩‍🎤 Director: ${movie.director}
👥 Actors: ${movie.stars}
📝 ${movie.review}
`;

  console.log("Movie info:");
  console.log(movieDescription);
}
