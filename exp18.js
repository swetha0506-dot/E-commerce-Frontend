const products = [
    {
        name: "Wireless Headphones",
        price: 1299,
        img: "https://cdn.pixabay.com/photo/2016/11/29/09/08/headphones-1868437_1280.jpg"
    },
    {
        name: "Smart Watch",
        price: 2499,
        img: "https://cdn.pixabay.com/photo/2016/11/29/07/22/fitness-1867701_1280.jpg"
    },
    {
        name: "Bluetooth Speaker",
        price: 899,
        img: "https://cdn.pixabay.com/photo/2020/01/06/10/36/speaker-4749786_1280.jpg"
    },
    {
        name: "Fitness Band",
        price: 1199,
        img: "https://cdn.pixabay.com/photo/2016/11/19/17/50/smartband-1841387_1280.jpg"
    },
    {
        name: "Laptop",
        price: 55999,
        img: "https://cdn.pixabay.com/photo/2014/05/02/21/50/home-office-336373_1280.jpg"
    },
    {
        name: "Gaming Mouse",
        price: 1999,
        img: "https://cdn.pixabay.com/photo/2018/03/21/19/10/gaming-mouse-3240728_1280.jpg"
    }
];

const productGrid = document.getElementById("productGrid");
const searchInput = document.getElementById("searchInput");
const cartCount = document.querySelector('.cart');
let count = 0;

// Display products in grid
function displayProducts(items) {
    productGrid.innerHTML = "";
    items.forEach(product => {
        const card = document.createElement("div");
        card.className = "product-card";
        card.innerHTML = `
            <img src="${product.img}" alt="${product.name}">
            <h3>${product.name}</h3>
            <p>₹${product.price}</p>
            <button>Add to Cart</button>
        `;
        productGrid.appendChild(card);

        // Add to cart functionality
        card.querySelector("button").addEventListener("click", () => {
            count++;
            cartCount.innerText = `🛒 ${count}`;
        });
    });
}

// Initial display
displayProducts(products);

// Search filtering
searchInput.addEventListener("input", () => {
    const filtered = products.filter(p =>
        p.name.toLowerCase().includes(searchInput.value.toLowerCase())
    );
    displayProducts(filtered);
});
