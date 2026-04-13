function getCart() {
    return JSON.parse(localStorage.getItem('cart')) || [];
}

function saveCart(cart) {
    localStorage.setItem('cart', JSON.stringify(cart));
}

function addToCart(productName, price) {
    let cart = getCart();
    cart.push({ name: productName, price: price });
    saveCart(cart);
    alert('Produto adicionado ao carrinho!');
    updateCartCount();
}

function removeFromCart(index) {
    let cart = getCart();
    cart.splice(index, 1);
    saveCart(cart);
    displayCart();
    updateCartCount();
}

function displayCart() {
    let cart = getCart();
    let cartItemsDiv = document.getElementById('cart-items');

    if (!cartItemsDiv) return; // evita erro

    let totalPrice = 0;
    cartItemsDiv.innerHTML = '';

    cart.forEach((item, index) => {
        let itemDiv = document.createElement('div');
        itemDiv.classList.add('item');

        itemDiv.innerHTML = `
            <p><strong>${item.name}</strong><br>R$ ${item.price.toFixed(2)}</p>
            <button class="remove-button" onclick="removeFromCart(${index})">Remover</button>
        `;

        cartItemsDiv.appendChild(itemDiv);
        totalPrice += item.price;
    });

    let total = document.getElementById('total-price');
    if (total) {
        total.textContent = `Total: R$ ${totalPrice.toFixed(2)}`;
    }
}

// 🔥 contador no ícone do carrinho
function updateCartCount() {
    let cart = getCart();
    let countElement = document.getElementById('cart-count');

    if (countElement) {
        countElement.textContent = cart.length;
    }
}

// roda em todas as páginas
document.addEventListener("DOMContentLoaded", function () {
    updateCartCount();
});