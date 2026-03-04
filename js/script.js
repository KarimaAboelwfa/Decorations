let allProducts = document.querySelector(".products");
let cartProductDiv = document.querySelector(".cart_products div");
let badge = document.querySelector(".cart-icon span");

let products = [
    { id: 1, imageUrl: "images/item1.jpeg", category: "Decor", name: "Aromatic Candle", price: "180" },
    { id: 2, imageUrl: "images/item2.jpeg", category: "Plants", name: "Mini Plant Pot", price: "150" },
    { id: 3, imageUrl: "images/item3.jpeg", category: "Wall", name: "Wall Art Frame", price: "350" },
    { id: 4, imageUrl: "images/item4.jpeg", category: "Decor", name: "Decorative Vase", price: "220" },
    { id: 5, imageUrl: "images/item5.jpeg", category: "Lighting", name: "LED Fairy Lights", price: "130" },
    { id: 6, imageUrl: "images/item6.jpeg", category: "Home", name: "Cushion Cover Set", price: "200" },
    { id: 7, imageUrl: "images/item7.jpeg", category: "Lighting", name: "Table Lamp", price: "300" },
    { id: 8, imageUrl: "images/item8.jpeg", category: "Home", name: "Wooden Tray", price: "250" },
    { id: 9, imageUrl: "images/item9.jpeg", category: "Wall", name: "Decorative Mirror", price: "400" },
    { id: 10, imageUrl: "images/item10.jpeg", category: "Wall", name: "Wall Clock", price: "280" },
    { id: 11, imageUrl: "images/item11.jpeg", category: "Decor", name: "Fragrance Diffuser", price: "230" },
    { id: 12, imageUrl: "images/item12.jpeg", category: "Decor", name: "Decorative Sculpture", price: "370" },
];

let addedItem = localStorage.getItem("ProductsInCart")
    ? JSON.parse(localStorage.getItem("ProductsInCart"))
    : [];

let favorites = localStorage.getItem("Favorites")
    ? JSON.parse(localStorage.getItem("Favorites"))
    : [];

//////////////////////////////////////////////////////////////////////////////////

function drawItems(items = products) {
    let y = items.map(item => {
        let inCart = addedItem.find(i => i.id === item.id);
        let isFav = favorites.find(f => f.id === item.id);
        return `
        <div class="item">
            <i class="fa-solid fa-heart" 
               onClick="addToFavorites(${item.id}, this)" 
               style="${isFav ? 'color: rgb(155, 93, 229);' : ''}"></i>
            <img src="${item.imageUrl}" alt="${item.name}">
            <p class="category">${item.category}</p>
            <p class="item-name">${item.name}</p>
            <p class="item-price">${item.price} EGP</p>
            <button 
                class="item-btn" 
                onClick="addToCart(${item.id}, this)"
                style="${inCart ? 'background: #3a2f4f; color: #fff;' : ''}"
            >
                ${inCart ? "Remove from Cart" : "Add to Cart"}
            </button>
        </div>
        `;
    });
    allProducts.innerHTML = y.join("");
}

//////////////////////////////////////////////////////////////////////////////////

function updateCart() {
    cartProductDiv.innerHTML = "";

    addedItem.forEach(item => {
        cartProductDiv.innerHTML += `
        <div class="cart-item" data-id="${item.id}">
            <p>${item.name} - ${item.price} EGP</p>
            <div class="quantity-controls">
                <button class="decrease">-</button>
                <span class="quantity">${item.quantity || 1}</span>
                <button class="increase">+</button>
            </div>
        </div>
        `;
    });

    if (addedItem.length > 0) {
        badge.style.display = "block";
        let totalQuantity = addedItem.reduce((sum, item) => sum + (item.quantity || 1), 0);
        badge.innerHTML = totalQuantity;
    } else {
        badge.style.display = "none";
    }

    cartProductDiv.querySelectorAll(".increase").forEach(btn => {
        btn.addEventListener("click", () => {
            let parent = btn.closest(".cart-item");
            let id = Number(parent.dataset.id);
            addedItem = addedItem.map(item => {
                if (item.id === id) item.quantity = (item.quantity || 1) + 1;
                return item;
            });
            localStorage.setItem("ProductsInCart", JSON.stringify(addedItem));
            updateCart();
        });
    });

    cartProductDiv.querySelectorAll(".decrease").forEach(btn => {
        btn.addEventListener("click", () => {
            let parent = btn.closest(".cart-item");
            let id = Number(parent.dataset.id);
            addedItem = addedItem.map(item => {
                if (item.id === id) item.quantity = (item.quantity || 1) - 1;
                return item;
            }).filter(item => item.quantity > 0);
            localStorage.setItem("ProductsInCart", JSON.stringify(addedItem));
            updateCart();
        });
    });
}

//////////////////////////////////////////////////////////////////////////////////

function addToCart(id, btn) {
    if (!localStorage.getItem("firstName")) {
        window.location = "login.html";
        return;
    }

    let product = products.find(p => p.id === id);
    let exist = addedItem.find(p => p.id === id);

    if (exist) {
        addedItem = addedItem.filter(p => p.id !== id);
        btn.innerHTML = "Add to Cart";
        btn.style.background = "";
        btn.style.color = "";
    } else {
        product.quantity = 1;
        addedItem.push(product);
        btn.innerHTML = "Remove from Cart";
        btn.style.background = "#3a2f4f";
        btn.style.color = "#fff";
    }

    localStorage.setItem("ProductsInCart", JSON.stringify(addedItem));
    updateCart();
}

//////////////////////////////////////////////////////////////////////////////////

function addToFavorites(id, btn) {
    if (!localStorage.getItem("firstName")) {
        window.location = "login.html";
        return;
    }

    let product = products.find(p => p.id === id);
    let exist = favorites.find(p => p.id === id);

    if (exist) {
        favorites = favorites.filter(p => p.id !== id);
        btn.style.color = "";
    } else {
        favorites.push(product);
        btn.style.color = "rgb(155, 93, 229)";
    }

    localStorage.setItem("Favorites", JSON.stringify(favorites));
}

//////////////////////////////////////////////////////////////////////////////////

let shoppingCartIcon = document.querySelector(".cart-icon");
let cartProducts = document.querySelector(".cart_products");
shoppingCartIcon.addEventListener("click", () => {
    if (cartProductDiv.innerHTML != "") {
        cartProducts.style.display = cartProducts.style.display === "block" ? "none" : "block";
    } else {
        alert("Your cart is empty");
    }
});

//////////////////////////////////////////////////////////////////////////////////

let searchInput = document.getElementById("search-input");
let searchType = document.getElementById("search-type");
searchInput.addEventListener("input", () => {
    let term = searchInput.value.toLowerCase();
    let type = searchType.value;

    let filtered = products.filter(item => {
        if (type === "name") return item.name.toLowerCase().includes(term);
        else if (type === "category") return item.category.toLowerCase().includes(term);
    });

    drawItems(filtered);
});

//////////////////////////////////////////////////////////////////////////////////

drawItems();
updateCart();