// JAWAHIR BY FAKIHA - PRODUCT NAMES

const productNames = {};

const jewelleryCategories = {
    "Earrings": [
        108, 123, 129, 141, 150, 168, 174, 198, 200,
        223, 225, 227, 234, 235, 237, 239, 243,
        251, 254, 260, 261, 262, 263, 264, 265,
        266, 267, 268, 269, 270, 271, 272, 273,
        274, 275, 276, 277, 278, 279, 280, 281, 282
    ],

    "Rings": [
        171, 177, 183, 187, 189, 191, 193, 195,
        197, 199, 220, 222, 224, 226, 228, 229,
        232, 240, 246, 248, 253, 256
    ],

    "Bracelets": [
        111, 117, 132, 135, 138, 144, 156, 180,
        186, 190, 192, 194, 196, 202, 206, 208,
        210, 216, 255, 257, 258
    ],

    "Necklaces": [
        120, 126, 147, 159, 162, 188, 204, 212,
        214, 218, 242, 252, 259, 283, 284, 285, 286
    ]
};

Object.entries(jewelleryCategories).forEach(([category, numbers]) => {
    numbers.forEach(number => {
        productNames[number] = category;
    });
});

productNames["bracelete"] = "Bracelet";

// ===== PRODUCT PRICES =====

const productPrices = {
    "108.jpg": 400,
    "111.jpg": 350,
    "117.jpg": 400,
    "120.jpg": 380,
    "123.jpg": 450,
    "126.jpg": 400,
    "129.jpg": 450,
    "132.jpg": 380,
    "135.jpg": 350,
    "138.jpg": 350,
    "141.jpg": 400,
    "144.jpg": 400,
    "147.jpg": 370,
    "150.jpg": 400,
    "156.jpg": 350,
    "159.jpg": 350,
    "162.jpg": 2450,
    "165.jpg": 350,
    "168.jpg": 600,
    "171.jpg": 700,
    "174.jpg": 600,
    "177.jpg": 700,
    "180.jpg": 400,
    "183.jpg": 600,
    "186.jpg": 400,
    "187.jpg": 600,
    "188.jpg": 400,
    "189.jpg": 600,
    "190.jpg": 350,
    "191.jpg": 600,
    "192.jpg": 400,
    "193.jpg": 1000,
    "194.jpg": 350,
    "195.jpg": 750,
    "196.jpg": 350,
    "197.jpg": 650,
    "198.jpg": 650,
    "199.jpg": 750,
    "200.jpg": 800,
    "202.jpg": 350,
    "204.jpg": 400,
    "206.jpg": 1600,
    "208.jpg": 1500,
    "210.jpg": 350,
    "212.jpg": 2600,
    "214.jpg": 1600,
    "216.jpg": 350,
    "218.jpg": 500,
    "220.jpg": 800,
    "222.jpg": 800,
    "223.jpg": 350,
    "224.jpg": 350,
    "225.jpg": 400,
    "226.jpg": 350,
    "227.jpg": 350,
    "228.jpg": 300,
    "229.jpg": 300,
    "232.jpg": 300,
    "234.jpg": 350,
    "235.jpg": 400,
    "237.jpg": 400,
    "239.jpg": 450,
    "240.jpg": 350,
    "242.jpg": 6500,
    "243.jpg": 350,
    "246.jpg": 350,
    "248.jpg": 300,
    "251.jpg": 350,
    "252.jpg": 1200,
    "253.jpg": 300,
    "254.jpg": 350,
    "256.jpg": 300,
    "257.jpg": 350,
    "258.jpg": 380,
    "259.jpg": 450,
    "260.jpg": 350,
    "261.jpg": 400,
    "262.jpg": 350,
    "263.jpg": 400,
    "264.jpg": 350,
    "265.jpg": 400,
    "266.jpg": 400,
    "267.jpg": 350,
    "268.jpg": 350,
    "269.jpg": 400,
    "270.jpg": 350,
    "271.jpg": 400,
    "272.jpg": 400,
    "273.jpg": 400,
    "274.jpg": 400,
    "275.jpg": 350,
    "276.jpg": 400,
    "277.jpg": 400,
    "278.jpg": 350,
    "279.jpg": 400,
    "280.jpg": 400,
    "281.jpg": 400,
    "282.jpg": 400,
    "283.jpg": 6500,
    "284.jpg": 2600,
    "285.jpg": 2450,
    "286.jpg": 1600,
    "bracelete.png": 350
};

// ===== PREMIUM COLLECTION OLD PRICES =====
const premiumOldPrices = {
    "171.jpg": 1000,
    "177.jpg": 1000,
    "195.jpg": 1200,
    "199.jpg": 1200,
    "220.jpg": 1200,
    "222.jpg": 1200,
    "197.jpg": 1000,
    "193.jpg": 1400,
    "191.jpg": 800,
    "189.jpg": 850,
    "183.jpg": 850,
    "187.jpg": 850,
    "162.jpg": 2950,
    "214.jpg": 2550,
    "212.jpg": 3200,
    "208.jpg": 1850,
    "206.jpg": 1800,
    "198.jpg": 800,
    "200.jpg": 1250,
    "242.jpg": 8000,
    "252.jpg": 1700,
    "283.jpg": 8000,
    "284.jpg": 3200,
    "285.jpg":2950,
    "286.jpg":2550
};
// ===== CREATE PRODUCT CARDS =====

const jewelleryGrid = document.querySelector(".all-jewellery-grid");

if (jewelleryGrid) {

    const items = Array.from(jewelleryGrid.children);

    items.forEach((item) => {

        // 108.jpg is already manually wrapped in jewellery-item
        if (item.classList.contains("jewellery-item")) {
            return;
        }

        if (item.tagName === "IMG") {

            const card = document.createElement("div");
            card.className = "jewellery-item";

            jewelleryGrid.insertBefore(card, item);
            card.appendChild(item);
            const imageFile = item.getAttribute("src").split("/").pop();

item.style.cursor = "pointer";

item.addEventListener("click", function () {
    window.location.href = `product.html?product=${encodeURIComponent(imageFile)}`;
});

            const fileName = item.getAttribute("src").split("/").pop();
            const priceValue = productPrices[fileName];

            if (priceValue !== undefined) {
               const price = document.createElement("p");
price.className = "product-price";

const oldPrice = premiumOldPrices[fileName];

if (window.location.pathname.endsWith("premium.html") && oldPrice !== undefined) {
    const discount = Math.round(
        ((oldPrice - priceValue) / oldPrice) * 100
    );

    price.innerHTML = `
        <del>Rs. ${oldPrice.toLocaleString()}</del>
        <strong>Rs. ${priceValue.toLocaleString()}</strong>
        <span class="discount-badge">${discount}% OFF</span>
    `;
} else {
    price.textContent = `Rs. ${priceValue.toLocaleString()}`;
}
const productName = document.createElement("h3");
productName.className = "jewellery-product-name";
productName.textContent = productNames[fileName.split(".")[0]] || "Jewellery";
card.appendChild(productName);
card.appendChild(price);
            }

            const buttons = document.createElement("div");
            buttons.className = "product-buttons";

            buttons.innerHTML = `
               <a href="product.html?product=${fileName}" class="shop-now">Shop Now</a>
                <button class="add-to-cart">Add to Cart</button>
            `;

            card.appendChild(buttons);
        }
    });
}


// ===== SHOPPING CART =====

let cart = JSON.parse(localStorage.getItem("jawahirCart")) || [];

const cartButton = document.querySelector(".cart-btn");

function updateBagCount() {
    if (cartButton) {
        cartButton.textContent = `Bag (${cart.length})`;
    }
}

updateBagCount();


// ===== ADD TO CART =====

document.addEventListener("click", function (event) {

    if (event.target.classList.contains("add-to-cart")) {

        const productCard = event.target.closest(".jewellery-item");
        const productImage = productCard.querySelector("img");

        const fileName = productImage.getAttribute("src").split("/").pop();
        const productPrice = productPrices[fileName];

        const product = {
    image: productImage.getAttribute("src"),
    price: productPrice,
    quantity: 1
};

        cart.push(product);

        localStorage.setItem("jawahirCart", JSON.stringify(cart));

        updateBagCount();

        event.target.textContent = "Added ✓";

        setTimeout(() => {
            event.target.textContent = "Add to Cart";
        }, 1000);
    }
});


// ===== DISPLAY CART PRODUCTS =====

const cartItems = document.querySelector("#cart-items");

if (cartItems) {

    if (cart.length === 0) {

        cartItems.innerHTML = `
            <p class="empty-cart">
                Your bag is currently empty.
            </p>
        `;

    } else {

        cartItems.innerHTML = "";

        cart.forEach((product, index) => {

            cartItems.innerHTML += `
                <div class="cart-item">

                    <img src="${product.image}" alt="Jewellery">

                    <div class="cart-item-info">

                        <p class="section-label">
                            JAWAHIR BY FAKIHA
                        </p>

                        <h3>Luxury Jewellery</h3>

             <p class="cart-price">
    Rs. ${product.price
        ? (product.price * (product.quantity || 1)).toLocaleString()
        : ""}
</p>         

<div class="quantity-control">
    <button class="qty-minus" data-index="${index}">−</button>
   <span class="qty-number">${product.quantity || 1}</span>
    <button class="qty-plus" data-index="${index}">+</button>
</div>

                        <button
                            class="remove-item"
                            data-index="${index}">
                            Remove
                        </button>

                    </div>

                </div>
            `;
        });
    }
}

// ===== CART TOTAL =====
if (cartItems && cart.length > 0) {

    const total = cart.reduce((sum, product) => {
        return sum + (product.price * (product.quantity || 1));
    }, 0);

    const totalBox = document.createElement("div");
    totalBox.className = "cart-total";

    totalBox.innerHTML = `
        <span>Total</span>
        <strong>Rs. ${total.toLocaleString()}</strong>
    `;

    cartItems.appendChild(totalBox);
}

// ===== REMOVE FROM CART =====

document.addEventListener("click", function (event) {

    if (event.target.classList.contains("remove-item")) {

        const index = Number(event.target.getAttribute("data-index"));

        cart.splice(index, 1);

        localStorage.setItem("jawahirCart", JSON.stringify(cart));

        location.reload();
    }
});
// ===== QUANTITY PLUS / MINUS =====

document.addEventListener("click", function (event) {

    if (event.target.classList.contains("qty-plus")) {

        const index = Number(event.target.getAttribute("data-index"));

        cart[index].quantity = (cart[index].quantity || 1) + 1;

        localStorage.setItem("jawahirCart", JSON.stringify(cart));

        location.reload();
    }

    if (event.target.classList.contains("qty-minus")) {

        const index = Number(event.target.getAttribute("data-index"));

        cart[index].quantity = cart[index].quantity || 1;

        if (cart[index].quantity > 1) {
            cart[index].quantity--;
        }

        localStorage.setItem("jawahirCart", JSON.stringify(cart));

        location.reload();
    }
});
// ===== CHECKOUT BUTTON =====

const checkoutArea = document.querySelector("#checkout-area");

if (checkoutArea) {
    if (cart.length > 0) {
        checkoutArea.style.display = "block";
    } else {
        checkoutArea.style.display = "none";
    }
}
// ===== CHECKOUT ORDER SUMMARY =====

const checkoutItems = document.querySelector("#checkout-items");
const checkoutTotalPrice = document.querySelector("#checkout-total-price");

if (checkoutItems && checkoutTotalPrice) {

    if (cart.length === 0) {

        checkoutItems.innerHTML = `
            <p class="empty-checkout">
                Your bag is currently empty.
            </p>
        `;

        checkoutTotalPrice.textContent = "Rs. 0";

    } else {

        checkoutItems.innerHTML = "";

        let checkoutTotal = 0;

        cart.forEach((product) => {

            const quantity = product.quantity || 1;
            const itemTotal = product.price * quantity;

            checkoutTotal += itemTotal;

            checkoutItems.innerHTML += `
                <div class="checkout-product">

                    <img src="${product.image}" alt="Jewellery">

                    <div class="checkout-product-info">
                        <h3>Luxury Jewellery</h3>

                        <p>
                            Quantity: ${quantity}
                        </p>

                        <strong>
                            Rs. ${itemTotal.toLocaleString()}
                        </strong>
                    </div>

                </div>
            `;
        });

        const deliveryCharges = checkoutTotal >= 1500 ? 0 : 200;
const grandTotal = checkoutTotal + deliveryCharges;

checkoutTotalPrice.innerHTML = `
    Subtotal: Rs. ${checkoutTotal.toLocaleString()}<br>
    Delivery: ${deliveryCharges === 0 ? "FREE" : `Rs. ${deliveryCharges}`}<br>
    <strong>Grand Total: Rs. ${grandTotal.toLocaleString()}</strong>
`;
    }
}
// ===== PLACE ORDER ON WHATSAPP =====

const checkoutForm = document.querySelector("#checkout-form");

if (checkoutForm) {

    checkoutForm.addEventListener("submit", function (event) {

        event.preventDefault();

        if (cart.length === 0) {
            alert("Your shopping bag is empty.");
            return;
        }

        const name = document.querySelector("#customer-name").value.trim();
        const phone = document.querySelector("#customer-phone").value.trim();
        const city = document.querySelector("#customer-city").value.trim();
        const address = document.querySelector("#customer-address").value.trim();

        let orderDetails = "";
        let total = 0;

        cart.forEach((product, index) => {

            const quantity = product.quantity || 1;
            const itemTotal = product.price * quantity;
            total += itemTotal;

          const fileName = product.image.split("/").pop();
const productCode = fileName === "bracelete.png"
    ? "JF-B01"
    : `JF-${fileName.split(".")[0]}`;

           orderDetails += `
${index + 1}. Product Code: ${productCode}
Quantity: ${quantity}
Price: Rs. ${itemTotal.toLocaleString()}
`;
        });

        const message = `
NEW ORDER - JAWAHIR BY FAKIHA

Customer Details

Name: ${name}
Phone: ${phone}
City: ${city}
Address: ${address}

Order Details
${orderDetails}

SUBTOTAL: Rs. ${total.toLocaleString()}
DELIVERY: ${total >= 1500 ? "FREE" : "Rs. 200"}
TOTAL: Rs. ${(total + (total >= 1500 ? 0 : 200)).toLocaleString()}
`;

        const whatsappNumber = "923143481225";

       const whatsappURL =
    `https://web.whatsapp.com/send?phone=${whatsappNumber}&text=${encodeURIComponent(message)}`;

        window.open(whatsappURL, "_blank");
        const orderConfirmation = document.querySelector("#order-confirmation");

if (orderConfirmation) {
    orderConfirmation.style.display = "block";
}

    });

}
// ===== PRODUCT DETAIL PAGE =====

const productDetailImg = document.querySelector("#product-detail-img");
const productDetailPrice = document.querySelector("#product-detail-price");

if (productDetailImg && productDetailPrice) {

    const params = new URLSearchParams(window.location.search);
    const productFile = params.get("product");

    if (productFile && productPrices[productFile] !== undefined) {

        productDetailImg.src = `images/${productFile}`;

        productDetailPrice.textContent =
            `Rs. ${productPrices[productFile].toLocaleString()}`;
    }
}
// ===== PRODUCT DETAIL QUANTITY =====

const detailMinus = document.querySelector("#detail-minus");
const detailPlus = document.querySelector("#detail-plus");
const detailQuantity = document.querySelector("#detail-quantity");

let selectedQuantity = 1;

if (detailMinus && detailPlus && detailQuantity) {

    detailPlus.addEventListener("click", function () {
        selectedQuantity++;
        detailQuantity.textContent = selectedQuantity;
    });

    detailMinus.addEventListener("click", function () {
        if (selectedQuantity > 1) {
            selectedQuantity--;
            detailQuantity.textContent = selectedQuantity;
        }
    });
}
// ===== PRODUCT DETAIL ADD TO BAG =====

const detailAddCart = document.querySelector("#detail-add-cart");

if (detailAddCart) {

    detailAddCart.addEventListener("click", function () {

        const params = new URLSearchParams(window.location.search);
        const productFile = params.get("product");

        if (!productFile || productPrices[productFile] === undefined) {
            return;
        }

        const product = {
            image: `images/${productFile}`,
            price: productPrices[productFile],
            quantity: selectedQuantity
        };

        cart.push(product);

        localStorage.setItem("jawahirCart", JSON.stringify(cart));

        updateBagCount();

        detailAddCart.textContent = "ADDED ✓";

        setTimeout(function () {
            detailAddCart.textContent = "ADD TO BAG";
        }, 1200);
    });
}
// ===== BUY NOW =====

const buyNowButton = document.querySelector("#buy-now");

if (buyNowButton) {

    buyNowButton.addEventListener("click", function () {

        const params = new URLSearchParams(window.location.search);
        const productFile = params.get("product");

        if (!productFile || productPrices[productFile] === undefined) {
            return;
        }

        const product = {
            image: `images/${productFile}`,
            price: productPrices[productFile],
            quantity: selectedQuantity
        };

        cart.push(product);

        localStorage.setItem("jawahirCart", JSON.stringify(cart));

        window.location.href = "checkout.html";
    });
}
// ===== MOBILE MENU =====

const mobileMenuBtn = document.querySelector(".mobile-menu-btn");
const mobileNavbar = document.querySelector(".navbar");

if (mobileMenuBtn && mobileNavbar) {
    mobileMenuBtn.addEventListener("click", function () {
        mobileNavbar.classList.toggle("mobile-open");
    });
    document.body.classList.toggle("menu-open");
}
// ===== MOBILE BACK BUTTON =====

if (!window.location.pathname.endsWith("index.html") &&
    window.location.pathname !== "/") {

    const header = document.querySelector(".header");

    if (header) {
        const backButton = document.createElement("button");

        backButton.className = "mobile-back-btn";
        backButton.innerHTML = "←";
        backButton.setAttribute("aria-label", "Go Back");

        backButton.addEventListener("click", function () {
            window.history.back();
        });

        header.prepend(backButton);
    }
}