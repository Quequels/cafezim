



 // include.js
function includeHTML() {
    let z, i, elmnt, file, xhttp;
    z = document.getElementsByTagName("*");
    for (i = 0; i < z.length; i++) {
        elmnt = z[i];
        file = elmnt.getAttribute("w3-include-html");
        if (file) {
            xhttp = new XMLHttpRequest();
            xhttp.onreadystatechange = function() {
                if (this.readyState == 4 && this.status == 200) {
                    elmnt.innerHTML = this.responseText;
                    elmnt.removeAttribute("w3-include-html");
                    includeHTML();
                }
            };
            xhttp.open("GET", file, true);
            xhttp.send();
            return;
        }
    }
}



function addToCart(productName, price) {
    let cart = JSON.parse(localStorage.getItem('cart')) || [];
    cart.push({ name: productName, price: price });
    localStorage.setItem('cart', JSON.stringify(cart));
    alert('Produto adicionado ao carrinho!');
}

function removeFromCart(index) {
    let cart = JSON.parse(localStorage.getItem('cart')) || [];
    cart.splice(index, 1);
    localStorage.setItem('cart', JSON.stringify(cart));
    displayCart(); // Atualiza a exibição do carrinho após a remoção
}

function displayCart() {
    let cart = JSON.parse(localStorage.getItem('cart')) || [];
    let cartItemsDiv = document.getElementById('cart-items');
    let totalPrice = 0;
    cartItemsDiv.innerHTML = '';

    cart.forEach((item, index) => {
        let itemDiv = document.createElement('div');
        itemDiv.classList.add('item');
        itemDiv.innerHTML = `
            <p>${item.name} - R$ ${item.price.toFixed(2)}</p>
            <button class="remove-button" onclick="removeFromCart(${index})">Excluir</button>
        `;
        cartItemsDiv.appendChild(itemDiv);
        totalPrice += item.price;
    });

    document.getElementById('total-price').textContent = `Total: R$ ${totalPrice.toFixed(2)}`;
}

// Display cart items when on the cart page
if (window.location.pathname.includes('carrinho.html')) {
    window.onload = displayCart;
}


document.addEventListener('DOMContentLoaded', function() {
    const categoriaSelect = document.getElementById('categoria');
    const precoSelect = document.getElementById('preco');
    const avaliacaoSelect = document.getElementById('avaliacao');
    const productList = document.getElementById('product-list');
    const products = productList.getElementsByClassName('product');

    function filterProducts() {
        const categoria = categoriaSelect.value;
        const preco = precoSelect.value;
        const avaliacao = avaliacaoSelect.value;

        for (let product of products) {
            const productCategoria = product.getAttribute('data-categoria');
            const productPreco = product.getAttribute('data-preco');
            const productAvaliacao = product.getAttribute('data-avaliacao');

            // Verifica cada filtro
            const categoriaMatch = (categoria === 'todos' || categoria === productCategoria);
            const precoMatch = (preco === 'todos' || preco === productPreco);
            const avaliacaoMatch = (avaliacao === 'todos' || avaliacao === productAvaliacao);

            if (categoriaMatch && precoMatch && avaliacaoMatch) {
                product.style.display = 'block';
            } else {
                product.style.display = 'none';
            }
        }
    }

    categoriaSelect.addEventListener('change', filterProducts);
    precoSelect.addEventListener('change', filterProducts);
    avaliacaoSelect.addEventListener('change', filterProducts);
});


function goToCheckout() {
    let cart = JSON.parse(localStorage.getItem('cart')) || [];

    if (cart.length === 0) {
        alert("Seu carrinho está vazio!");
        return;
    }

    // redireciona pra página de pagamento
    window.location.href = "checkout.html";
}



// teste Carousel
const prevButton = document.querySelector('.prev');
const nextButton = document.querySelector('.next');
const carouselImages = document.querySelector('.carousel-images');
const images = document.querySelectorAll('.carousel-images img');

let index = 0;
const totalImages = images.length;

function showImage(index) {
    const offset = -index * 100;
    carouselImages.style.transform = `translateX(${offset}%)`;
}

function showNextImage() {
    index = (index + 1) % totalImages;
    showImage(index);
}

function showPrevImage() {
    index = (index - 1 + totalImages) % totalImages;
    showImage(index);
}

prevButton.addEventListener('click', showPrevImage);
nextButton.addEventListener('click', showNextImage);

// Autoplay
let autoplayInterval = setInterval(showNextImage, 3000);

// Pausar autoplay ao passar o mouse sobre o carrossel
const carousel = document.querySelector('.carousel');
carousel.addEventListener('mouseover', () => {
    clearInterval(autoplayInterval);
});

carousel.addEventListener('mouseout', () => {
    autoplayInterval = setInterval(showNextImage, 3000);
});


//formulario
document.addEventListener("DOMContentLoaded", function() {
    const form = document.querySelector('form');
    const nameInput = document.querySelector('input[type="text"]');
    const emailInput = document.querySelector('input[type="email"]');
    const phoneInput = document.querySelector('input[type="number"]');

    form.addEventListener("submit", function(event) {
        event.preventDefault(); // Impede o envio do formulário para validação

        let isValid = true;

        // Validação do nome
        if (nameInput.value.trim() === "") {
            alert("Por favor, preencha o campo de nome.");
            isValid = false;
        }

        // Validação do e-mail
        if (emailInput.value.trim() === "") {
            alert("Por favor, preencha o campo de e-mail.");
            isValid = false;
        } else if (!validateEmail(emailInput.value)) {
            alert("Por favor, insira um endereço de e-mail válido.");
            isValid = false;
        }

        // Validação do telefone
        if (phoneInput.value.trim() === "") {
            alert("Por favor, preencha o campo de telefone.");
            isValid = false;
        }

        // Se todos os campos forem válidos, o formulário pode ser enviado
        if (isValid) {
            alert("Formulário enviado com sucesso!");
            form.submit(); // Envia o formulário
        }
    });

    // Função para validar o formato do e-mail
    function validateEmail(email) {
        const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        return re.test(email);
    }
});





document.addEventListener("DOMContentLoaded", function() {
    const form = document.getElementById('contact-form');

    form.addEventListener("submit", function(event) {
        event.preventDefault(); // Impede o envio padrão do formulário

        // Exibir um alert com a mensagem "MENSAGEM ENVIADA"
        alert("MENSAGEM ENVIADA");

        // Opcional: Limpar o formulário
        form.reset();
    });
});


//checkout 

document.addEventListener("DOMContentLoaded", function () {
    let cart = JSON.parse(localStorage.getItem('cart')) || [];
    let resumo = document.getElementById('resumo');

    let total = 0;

    cart.forEach(item => {
        let p = document.createElement('p');
        p.textContent = `${item.name} - R$ ${item.price.toFixed(2)}`;
        resumo.appendChild(p);

        total += item.price;
    });

    let totalEl = document.createElement('h3');
    totalEl.textContent = `Total: R$ ${total.toFixed(2)}`;
    resumo.appendChild(totalEl);
});

// simulação de pagamento
document.querySelector('.form-checkout').addEventListener('submit', function(e) {
    e.preventDefault();

    alert("Pagamento realizado com sucesso! ☕");

    localStorage.removeItem('cart');
    window.location.href = "index.html";
});


