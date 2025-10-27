"use strict";

window.addEventListener("load", initApp);

function initApp() {
  // Find vores movies-sektion
  const moviesSection = document.querySelector("#movies");
  console.log("Movies section fundet:", moviesSection);

  // Find h1 overskriften
  const header = document.querySelector("h1");
  console.log("Header fundet:", header);

  // Ændre tekstindhold
  header.textContent = "🎬 Velkommen til Movie App!";

  // Tilføj HTML-indhold
  moviesSection.innerHTML = `
        <article class="movie">
            <h2>The Matrix</h2>
            <p>Udgivet: 1999</p>
        </article>
    `;
}

// STEP 3

function initApp() {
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
  ];

  // Find vores movies-sektion
  const moviesSection = document.querySelector("#movies");

  // Opret HTML for hver film
  let movieHTML = "";

  for (const movie of allMovies) {
    movieHTML += `
            <article class="movie">
                <h2>${movie.title}</h2>
                <p>Udgivet: ${movie.year}</p>
                <p>Rating: ⭐ ${movie.rating}</p>
                <p>Genre: ${movie.genre.join(", ")}</p>
            </article>
        `;
  }

  // Indsæt al HTML på én gang
  moviesSection.innerHTML = movieHTML;
}

// STEP 4

function initApp() {
  // Funktion med flere parametre
  function sayHelloToUser(name, age) {
    console.log(`Hej ${name}! Du er ${age} år og velkommen til filmappen! 🎬`);
  }

  // Giv flere inputs til funktionen
  sayHelloToUser("Emma", 25);
  sayHelloToUser("Lucas", 30);
  sayHelloToUser("Sofie", 26);
}

// STEP 5
function initApp() {
  // Funktion der beregner og returnerer en værdi
  function calculateMovieAge(releaseYear) {
    const currentYear = 2025;
    const age = currentYear - releaseYear;
    return age; // Send resultatet tilbage!
  }

  // Gem resultatet i en variabel
  const matrixAge = calculateMovieAge(1999);
  console.log("The Matrix er", matrixAge, "år gammel");

  // Eller brug det direkte
  console.log("Inception er", calculateMovieAge(2010), "år gammel");
}
