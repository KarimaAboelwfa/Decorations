let ProductsInCart = localStorage.getItem("ProductsInCart")
let allProducts = document.querySelector(".products-cart")
let totalPriceDiv = document.querySelector(".total-price");

let badge = document.querySelector(".cart-icon span");
let cartProductDiv = document.querySelector(".cart_products div");

let addedItem = localStorage.getItem("ProductsInCart")
    ? JSON.parse(localStorage.getItem("ProductsInCart"))
    : [];

if (ProductsInCart) {
    let item = JSON.parse(ProductsInCart);
    drawCartProducts(item);
}

function drawCartProducts(products) {
    if (products.length === 0) {
        allProducts.innerHTML = "<p>Your cart is empty</p>";
        totalPriceDiv.innerHTML = "Total Price: 0 EGP";
        return;
    }

    let y = products.map((item) => {
        return `
        <div class="item-cart">
            <img src="${item.imageUrl}" alt="${item.name}">
            <div class="card-data">
                <p class="category">${item.category}</p>
                <p class="item-name">${item.name}</p>
                <p class="item-price">${item.price} EGP</p>
                <div class="bottom-card">
                    <div class="quantity-controls">
                        <button class="decrease" onClick="changeQuantity(${item.id}, -1)">-</button>
                        <span class="quantity">${item.quantity ? item.quantity : 1}</span>
                        <button class="increase" onClick="changeQuantity(${item.id}, 1)">+</button>
                    </div>
                    <button class="item-btn" onClick="removeFromCart(${item.id})">Remove From Cart</button>
                </div>
            </div>
        </div>
        `
    })
    allProducts.innerHTML = y.join("");

    let total = products.reduce((sum, item) => sum + Number(item.price) * (item.quantity || 1), 0);
    totalPriceDiv.innerHTML = `Total Price: ${total} EGP`;
}

function removeFromCart(id) {
    let ProductsInCart = localStorage.getItem("ProductsInCart");
    let items = JSON.parse(ProductsInCart);

    let filteredItems = items.filter(item => item.id !== id);

    localStorage.setItem("ProductsInCart", JSON.stringify(filteredItems));

    addedItem = filteredItems;

    drawCartProducts(filteredItems);
    updateBadge();
}

function changeQuantity(id, change) {
    let items = JSON.parse(localStorage.getItem("ProductsInCart")) || [];

    items = items.map(item => {
        if (item.id === id) {
            let newQuantity = (item.quantity || 1) + change;
            item.quantity = newQuantity;
        }
        return item;
    })
    items = items.filter(item => item.quantity > 0);

    localStorage.setItem("ProductsInCart", JSON.stringify(items));
    addedItem = items;
    drawCartProducts(items);
    updateBadge();
}

/////////////////////////////////////////////////////////////////////////

let FavoritesInStorage = localStorage.getItem("Favorites");
let favorites = FavoritesInStorage ? JSON.parse(FavoritesInStorage) : [];
let favoritesProductsDiv = document.querySelector(".favorites-products");

drawFavoriteProducts(favorites);

function drawFavoriteProducts(favorites) {
    if (!favorites || favorites.length === 0) {
        favoritesProductsDiv.innerHTML = "<p>No favorites yet</p>";
        return;
    }

    let y = favorites.map(item => {
        return `
        <div class="item">
        <i class="fa-solid fa-heart" onClick="removeFromFavorites(${item.id})" style="color: rgb(155, 93, 229)"></i>
            <img src="${item.imageUrl}" alt="${item.name}">
            <p class="category">${item.category}</p>
            <p class="item-name">${item.name}</p>
        </div>
        `;
    });

    favoritesProductsDiv.innerHTML = y.join("");
}

function removeFromFavorites(id) {
    favorites = favorites.filter(item => item.id !== id);
    localStorage.setItem("Favorites", JSON.stringify(favorites));
    drawFavoriteProducts(favorites);
}

///////////////////////////////////////////////////////////////////////////////

function updateBadge() {
    if (addedItem.length > 0) {
        badge.style.display = "block";
        let totalQuantity = addedItem.reduce((sum, item) => sum + (item.quantity || 1), 0);
        badge.innerHTML = totalQuantity;

        cartProductDiv.innerHTML = "";
        addedItem.forEach(item => {
            cartProductDiv.innerHTML += `<p>${item.name} x ${item.quantity || 1}</p>`;
        });
    } else {
        badge.style.display = "none";
        cartProductDiv.innerHTML = "";
    }
}

updateBadge();