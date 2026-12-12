const products = [
    {
        id: 1,
        name: "كرواسون",
        category: "croissant",
        price: 8,
        image: "img/croissant.jpg",
        description: "كرواسون طازج وهش ولذيذ."
    },

    {
        id: 2,
        name: "فطائر",
        category: "pies",
        price: 7,
        image: "img/pies.jpg",
        description: "فطائر شهية محشوة بالجبنة."
    },
    {
        id: 3,
        name: "مناقيش",
        category: "manakish",
        price: 6,
        image: "img/manakish.jpg",
        description: "مناقيش طازجة بالزعتر."
    },
    {
        id: 4,
        name: "بيتزا صغيرة",
        category: "pizza",
        price: 9,
        image: "img/pizza.jpg",
        description: "بيتزا صغيرة بمكونات لذيذة."
    },
    {
        id: 5,
        name: "كرواسون بالشوكولاتة",
        category: "croissant",
        price: 10,
        image: "img/croissan.jpg",
        description: "كرواسون محشو بالشوكولاتة."
    }
];


let cart = JSON.parse(localStorage.getItem("cart")) || [];


function displayProducts(list) {
const container = document.getElementById("products-container");

    container.innerHTML = "";

    document.getElementById("no-results").style.display =
    list.length === 0 ? "block" : "none";

    list.forEach(product => {
    container.innerHTML += `
            <div class="product-card">
            <img src="${product.image}" alt="${product.name}">
            <h3>${product.name}</h3>
            <p>${product.price} شيكل</p>
            <button class="btn" onclick="showDetails(${product.id})">
             التفاصيل
            </button>

                <button class="btn" onclick="addToCart(${product.id})">
                    أضيفي للسلة
                </button>
               </div>
        `;
    });
}


function showDetails(id) {
    const product = products.find(p => p.id === id);

    document.getElementById("product-details").innerHTML = `
        <img src="${product.image}" alt="${product.name}">
        <h3>${product.name}</h3>
        <p>${product.description}</p>
        <p>${product.price} شيكل</p>
        <button class="btn" onclick="addToCart(${product.id})">
            أضيفي للسلة
        </button>
    `;

    document.getElementById("details").scrollIntoView();
}


function addToCart(id) {
const item = cart.find(p => p.id === id);

    if (item) {
        item.quantity++;
    } else {
        cart.push({ id: id, quantity: 1 });
    }

    saveCart();
    displayCart();

    alert("تمت إضافة المنتج إلى السلة ");
}


function displayCart() {
const container = document.getElementById("cart-container");

    container.innerHTML = "";
    let total = 0;
    let count = 0;

    if (cart.length === 0) {
        container.innerHTML = "<p>سلة التسوق فارغة 🛒</p>";
    }

    cart.forEach(item => {
    const product = products.find(p => p.id === item.id);

    const price = product.price * item.quantity;

        total += price;
        count += item.quantity;

        container.innerHTML += `
            <div class="cart-item">
            <h3>${product.name}</h3>
            <p>${product.price} شيكل</p>
            <button class="btn" onclick="changeQuantity(${item.id}, -1)">-</button>
            <span>${item.quantity}</span>
            <button class="btn" onclick="changeQuantity(${item.id}, 1)">+</button>
            <button class="btn" onclick="removeItem(${item.id})">حذف</button>
            </div>
        `;
    });

    document.getElementById("total").textContent = total;
    document.getElementById("cart-count").textContent = count;
}


function changeQuantity(id, amount) {
const item = cart.find(p => p.id === id);

    item.quantity += amount;
    if (item.quantity <= 0) {
        removeItem(id);
    } else {
        saveCart();
        displayCart();
    }
}


function removeItem(id) {
cart = cart.filter(p => p.id !== id);

    saveCart();
    displayCart();
}


function saveCart() {
localStorage.setItem("cart", JSON.stringify(cart));
}


document.getElementById("search").addEventListener("input", function() {
const value = this.value.trim().toLowerCase();

    const result = products.filter(p =>
        p.name.toLowerCase().includes(value)
    );

    displayProducts(result);
});


document.getElementById("category").addEventListener("change", function() {
const value = this.value;

    const result = value === "all"
        ? products
        : products.filter(p => p.category === value);

    displayProducts(result);
});


document.getElementById("contact-form").addEventListener("submit", function(e) {
e.preventDefault();

    alert("تم إرسال رسالتك بنجاح ");

    this.reset();
});


displayProducts(products);
displayCart();