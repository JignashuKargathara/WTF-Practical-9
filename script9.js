
const apiURL = "https://fakestoreapi.com/products";

// GET Request - Retrieve Products
async function getProducts() {

    const productDiv = document.getElementById("products");
    const message = document.getElementById("message");

    productDiv.innerHTML = "";
    message.innerHTML = "Loading products...";

    try {

        const response = await fetch(apiURL);

        if (!response.ok) {
            throw new Error("Failed to retrieve products");
        }

        const products = await response.json();

        products.forEach(product => {

            productDiv.innerHTML += `
                <div class="card">
                    <img src="${product.image}" alt="Product">
                    <h3>${product.title}</h3>
                    <p>Price: $${product.price}</p>
                    <p>Category: ${product.category}</p>
                </div>
            `;

        });

        message.innerHTML = "Products loaded successfully!";

    }
    catch (error) {

        message.innerHTML = "Error: " + error.message;

    }
}


// POST Request - Add New Product
document.getElementById("productForm")
.addEventListener("submit", async function(event) {

    event.preventDefault();

    const newProduct = {

        title: document.getElementById("title").value,
        price: Number(document.getElementById("price").value),
        category: document.getElementById("category").value

    };

    try {

        const response = await fetch(apiURL, {

            method: "POST",

            headers: {
                "Content-Type": "application/json"
            },

            body: JSON.stringify(newProduct)

        });

        if (!response.ok) {
            throw new Error("Failed to add product");
        }

        const result = await response.json();

        document.getElementById("message").innerHTML =
            "Product added successfully! Product ID: " + result.id;

        document.getElementById("productForm").reset();

    }
    catch (error) {

        document.getElementById("message").innerHTML =
            "Error: " + error.message;

    }

});
