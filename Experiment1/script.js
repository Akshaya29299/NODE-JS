let cart = JSON.parse(localStorage.getItem("cart")) || [];

function addToCart(book) {
    cart.push(book);
    localStorage.setItem("cart", JSON.stringify(cart));
    alert("Added to cart");
}

function loadCart() {
    let cartDiv = document.getElementById("cartItems");
    if (!cartDiv) return;

    cartDiv.innerHTML = "";

    cart.forEach(item => {
        let div = document.createElement("div");
        div.className = "cart-item";
        div.textContent = item;
        cartDiv.appendChild(div);
    });
}

loadCart();