"use strict";

window.addEventListener("load", initApp);

function initApp() {
  console.log("Movie App kører! 🎬");
  // Her skal vi tilføje den nye kode med funktioner

  // Definér en funktion
  function sayHello() {
    console.log("Velkommen til Movie App! 🎬");
  }

  // Kald (brug) funktionen
  sayHello();
  sayHello(); // Vi kan kalde den flere gange!

  // En funktion der tager imod input
  function sayHelloTo(name) {
    console.log(`Velkommen til Movie App, ${name}! 🎬`);
  }

  // Nu kan vi hilse på forskellige personer
  sayHelloTo("Emma");
  sayHelloTo("Lucas");
  sayHelloTo("Sofia");

  // Prøv også med en variabel
  const userName = "Thomas";
  sayHelloTo(userName);

  // En funktion der returnerer en værdi
  function calculateMovieLength(hours, minutes) {
    const totalMinutes = hours * 60 + minutes;
    return totalMinutes; // Send resultatet tilbage
  }

  // Brug funktionen og gem resultatet
  const length1 = calculateMovieLength(2, 15); // 2 timer og 15 minutter
  console.log("Film længde i minutter:", length1);

  const length2 = calculateMovieLength(1, 45); // 1 time og 45 minutter
  console.log("Anden film længde:", length2);

  // Vi kan også bruge returværdien direkte
  if (calculateMovieLength(3, 0) > 150) {
    console.log("Det er en lang film!");
  }

  // Vores movie database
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
  ];

  // Funktion der finder en film ud fra id
  function findMovieById(movieId) {
    for (const movie of allMovies) {
      if (movie.id === movieId) {
        return movie;
      }
    }
    return null; // Returner null hvis filmen ikke findes
  }

  // Funktion der laver en pæn tekst om filmen
  function createMovieDescription(movie) {
    return `
    🎬 ${movie.title} (${movie.year})
    🎭 Genre: ${movie.genre.join(", ")}
    ⭐ Rating: ${movie.rating}
    `;
  }

  // Nu kan vi nemt finde og vise film!
  const movie = findMovieById(1); // Find The Matrix
  if (movie) {
    console.log(createMovieDescription(movie));
  }
}
