const express = require('express'); // Importing the Express library to create our server
const app = express(); // Initializing the Express application
app.use(express.json());  // Middleware to parse JSON bodies from incoming requests

// Our "Database" for today - now with more data points!
let movies = [
    { id: 1, title: "Inception", director: "Christopher Nolan", year: 2010, genre: "Sci-Fi" },
    { id: 2, title: "The Matrix", director: "The Wachowskis", year: 1999, genre: "Action" },
    { id: 3, title: "Parasite", director: "Bong Joon-ho", year: 2019, genre: "Thriller" },
    { id: 4, title: "Spirited Away", director: "Hayao Miyazaki", year: 2001, genre: "Animation" },
    { id: 5, title: "Spirited Away", director: "Hayao Miyazaki", year: 2001, genre: "Animation" },
    { id: 6, title: "Spirited Away", director: "Hayao Miyazaki", year: 2001, genre: "Animation" }
   
];


// // Updated GET Method: Handles BOTH "all movies" AND "filtered range"
// app.get('/movies', (req, res) => {
//     const start = parseInt(req.query.start);
//     const end = parseInt(req.query.end);

//     // If the user typed ?start=X&end=Y in Postman
//     if (!isNaN(start) && !isNaN(end)) {
//         const range = movies.slice(start - 1, end);
//         return res.json(range); // Returns only the range and STOPS
//     }

//     // Default: If no query params are used, show the whole list
//     res.json(movies);
// });

// 1. GET Method: Retrieve the whole collection
app.get('/movies', (req, res) => {
    res.json(movies); // The "Response" from your lecture
});

// 2. GET Method: Retrieve a specific movie by ID
app.get('/movies/:id', (req, res) => {
    const movie = movies.find(m => m.id === parseInt(req.params.id));
    if (!movie) return res.status(404).send("Movie not found");
    res.json(movie);
});

// 3. POST Method: Add a new movie
app.post('/movies', (req, res) => {
    const newMovie = {
        id: movies.length + 1,
        title: req.body.title,
        director: req.body.director,
        year: req.body.year,
        genre: req.body.genre
    }; //same structure as the existing movies to maintain consistency
    movies.push(newMovie);
    res.status(201).json(newMovie);
});

// 4. DELETE Method: Remove a movie by ID
app.delete('/movies/:id', (req, res) => {
    const movieId = parseInt(req.params.id); // Get the ID from the URL
    const index = movies.findIndex(m => m.id === movieId);

    if (index === -1) {
        return res.status(404).send("Movie not found"); // Error if ID doesn't exist
    }

    movies.splice(index, 1); // Delete the movie from the list
    res.send(`Movie with ID ${movieId} deleted successfully!`);
});



app.listen(3000, () => console.log('Movie API running on http://localhost:3000'));