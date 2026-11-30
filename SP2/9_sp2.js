
async function searchBooks() {

    const search = document.getElementById("search").value;

    const results = document.getElementById("results");
    const message = document.getElementById("message");

    if (search.trim() === "") {
        message.innerHTML = "Please enter a book name!";
        results.innerHTML = "";
        return;
    }

    message.innerHTML = "Searching books...";
    results.innerHTML = "";

    try {

        // Send GET request to Google Books API

        const apiURL =
            "https://www.googleapis.com/books/v1/volumes?q="
            + encodeURIComponent(search);

        const response = await fetch(apiURL);

        if (!response.ok) {
            throw new Error("Unable to fetch books");
        }

        const data = await response.json();

        if (!data.items || data.items.length === 0) {
            throw new Error("No books found!");
        }

        // Display book details

        data.items.forEach(book => {

            const info = book.volumeInfo;

            const title = info.title || "No Title";
            const author = info.authors
                ? info.authors.join(", ")
                : "Unknown Author";

            const publisher = info.publisher || "Not Available";

            const description = info.description
                ? info.description.substring(0, 100) + "..."
                : "No Description Available";

            const image = info.imageLinks
                ? info.imageLinks.thumbnail
                : "";

            results.innerHTML += `
                <div class="book">

                    <img src="${image || 'https://placehold.co/120x160?text=No+Image'}"
                         alt="Book Cover">

                    <h3>${title}</h3>

                    <p><b>Author:</b> ${author}</p>

                    <p><b>Publisher:</b> ${publisher}</p>

                    <p>${description}</p>

                </div>
            `;

        });

        message.innerHTML = "Books loaded successfully!";

    }
    catch (error) {

        message.innerHTML = "Error: " + error.message;

    }
}
