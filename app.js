"use strict"; // Enable strict mode for better error checking

// #0: Start app når DOM er loaded (hele HTML siden er færdig med at indlæse)
document.addEventListener("DOMContentLoaded", initApp);

// #1: Initialize the app
function initApp() {
  console.log("initApp: Movie App is running 🎉"); // Log to the console that the app is running

  // Vores første film-variabel
  const title = "The Matrix";
  console.log("Film titel:", title);

  // Numbers (tal)
  const year = 1999; // Helt tal - ingen anførselstegn
  const rating = 8.7; // Decimal tal - med punktum

  // Strings (tekst)
  const genre = "Action"; // Tekst - med anførselstegn
  const director = "Christopher Nolan";

  // Arrays (lister)
  const actors = ["Keanu Reeves", "Laurence Fishburne"]; // Liste af skuespillere

  // Mere tekst
  const description = "A computer programmer discovers..."; // Film beskrivelse
  const image = "matrix.jpg"; // Reference til film plakat

  // Test alle vores variabler
  console.log("År:", year);
  console.log("Rating:", rating);
  console.log("Genre:", genre);
  console.log("Instruktør:", director);
  console.log("Skuespillere:", actors);
  console.log("Beskrivelse:", description);
  console.log("Plakat:", image);

  // let variabler KAN ændres
  let userRating = 4.5; // Start rating
  console.log("Start rating:", userRating);

  userRating = 5.0; // Opdater rating
  console.log("Ny rating:", userRating);

  // Flere eksempler på let
  let isFavorite = false;
  console.log("Er det en favoritfilm?", isFavorite);

  isFavorite = true; // Ændrer boolean værdi
  console.log("Efter opdatering:", isFavorite);

  let views = 0;
  views = views + 1; // Øger visninger med 1
  console.log("Antal visninger:", views);
}
