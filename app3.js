"use strict"; // Enable strict mode for better error checking

// #0: Start app når DOM er loaded (hele HTML siden er færdig med at indlæse)
document.addEventListener("DOMContentLoaded", initApp);

// #1: Initialize the app
function initApp() {
  console.log("initApp: Movie App is running 🎉"); // Log to the console that the app is running

  // Opret array af filmtitler
  const movieTitles = ["The Matrix", "Inception", "Interstellar"];

  // Få fat i enkelte film (VIGTIGT: vi starter fra 0!)
  console.log("Første film:", movieTitles[0]); // The Matrix
  console.log("Anden film:", movieTitles[1]); // Inception
  console.log("Tredje film:", movieTitles[2]); // Interstellar

  // Find ud af hvor mange film vi har
  console.log("Antal film:", movieTitles.length); // 3

  // Tilføj en film til slutningen
  movieTitles.push("The Dark Knight");
  console.log("Efter tilføjelse:", movieTitles);

  // Tilføj flere film på én gang
  movieTitles.push("Pulp Fiction", "Goodfellas");
  console.log("Efter flere tilføjelser:", movieTitles);

  // Fjern den sidste film
  const removedMovie = movieTitles.pop();
  console.log("Fjernet film:", removedMovie);
  console.log("Efter fjernelse:", movieTitles);

  // Fjern den første film
  const firstRemoved = movieTitles.shift();
  console.log("First removed:", firstRemoved);
  console.log("List now:", movieTitles);

  // Array med tal (numbers)
  const releaseYears = [1999, 2010, 2014];
  const ratings = [8.7, 8.8, 8.6];

  // Array med true/false (booleans)
  const isFavorite = [true, false, true];

  // Array med blandet indhold
  const movieInfo = ["The Matrix", 1999, 8.7, true];

  // Vis alle arrays
  console.log("Titler:", movieTitles);
  console.log("Årstal:", releaseYears);
  console.log("Ratings:", ratings);
  console.log("Favoritter:", isFavorite);
  console.log("Blandet info:", movieInfo);

  // Beregn gennemsnit af ratings
  const sum = ratings[0] + ratings[1] + ratings[2];
  const average = sum / ratings.length;
  console.log("Gennemsnitlig rating:", average);

  // Find længden af listen
  console.log("Antal film i listen:", movieTitles.length);
  console.log("Sidste film (smart måde):", movieTitles[movieTitles.length - 1]);
}
