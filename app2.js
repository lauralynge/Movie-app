"use strict"; // Enable strict mode for better error checking

// #0: Start app når DOM er loaded (hele HTML siden er færdig med at indlæse)
document.addEventListener("DOMContentLoaded", initApp);

// #1: Initialize the app
function initApp() {
  console.log("initApp: Movie App is running 🎉"); // Log to the console that the app is running

  // String sammensætning (concatenation)
  const director = "Christopher Nolan";
  const movie = "Inception";
  const year = 2010;
  const genre = "action";

  // Den gamle måde (med +)
  const oldWay =
    "Filmen " + movie + " fra " + year + " er instrueret af " + director;
  console.log("Gamle måde:", oldWay);

  // Den nye måde (med template literals ` `)
  const newWay = `Filmen ${movie} fra ${year} er instrueret af ${director}`;
  console.log("Nye måde:", newWay);

  // Regn med tal
  let rating = 8.5;
  rating = rating + 0.3; // Læg 0.3 til
  console.log("Ny rating:", rating);

  let views = 0;
  views = views + 1; // Tæl én visning
  console.log("Antal visninger:", views);

  // Genveje til matematik
  views += 1; // Samme som: views = views + 1
  rating += 0.1; // Samme som: rating = rating + 0.1
  console.log("Opdaterede værdier:", views, rating);

  // let = can be changed later
  let userRating = 4.5;
  console.log("Start rating:", userRating);

  // Change the value (this works!)
  userRating = 5.0;
  console.log("New rating:", userRating);

  // Old way (works, but messy)
  const oldMessage = "The movie " + movie + " is from " + year;
  console.log("Old way:", oldMessage);

  // Smart way with template literals
  const smartMessage = `The movie ${movie} is from ${year}`;
  console.log("Smart way:", smartMessage);

  // Multiple variables in same template literal
  const complexMessage = `Movie: ${movie}, Year: ${year}, Rating: ${userRating}, Genre: ${genre}`;
  console.log("Complete info:", complexMessage);

  // Multiple lines in same message (like your project's movie details)
  const multiLineMessage = `🎬 MOVIE INFO:
Title: ${movie}
Year: ${year}
Rating: ${userRating}/10
Genre: ${genre}`;
  console.log(multiLineMessage);

}
