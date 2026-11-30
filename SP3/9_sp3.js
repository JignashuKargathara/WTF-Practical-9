
const apiKey = "YOUR_API_KEY";

async function searchMovie() {

    const movie = document.getElementById("movie").value;

    const message = document.getElementById("message");
    const result = document.getElementById("result");

    if (movie.trim() === "") {
        message.innerHTML = "Please enter a movie name!";
        result.innerHTML = "";
        return;
    }

    message.innerHTML = "Searching movie...";
    result.innerHTML = "";

    try {

        // Send GET request to OMDb API

        const apiURL =
            "https://www.omdbapi.com/?t="
            + encodeURIComponent(movie)
            + "&plot=short&apikey=" + apiKey;

        const response = await fetch(apiURL);

        if (!response.ok) {
            throw new Error("Unable to fetch movie details");
        }

        const data = await response.json();

        // Check API response

        if (data.Response === "False") {
            throw new Error(data.Error);
        }

        // Display movie information

        const poster = data.Poster !== "N/A"
            ? data.Poster
            : "https://placehold.co/200x280?text=No+Poster";

        result.innerHTML = `
            <div class="movie-card">

                <img src="${poster}" alt="Movie Poster">

                <h2>${data.Title}</h2>

                <p><b>Year:</b> ${data.Year}</p>

                <p><b>Genre:</b> ${data.Genre}</p>

                <p><b>Director:</b> ${data.Director}</p>

                <p><b>Actors:</b> ${data.Actors}</p>

                <p><b>IMDb Rating:</b> ${data.imdbRating}</p>

                <p><b>Description:</b> ${data.Plot}</p>

            </div>
        `;

        message.innerHTML = "Movie loaded successfully!";

    }
    catch (error) {

        message.innerHTML = "Error: " + error.message;

        result.innerHTML = "";

    }
}
