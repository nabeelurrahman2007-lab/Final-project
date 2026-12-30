let cartItems = [];

try {
    cartItems = JSON.parse(localStorage.getItem("noblePerfumesCart")) || [];
} catch (error) {
    cartItems = [];
}

document.addEventListener("DOMContentLoaded", function () {
    const menuToggle = document.querySelector(".navbar-toggler");
    const menu = document.querySelector("#mainMenu");

    if (menuToggle && menu) {
        menuToggle.addEventListener("click", function () {
            const isOpen = menu.classList.toggle("show");
            menuToggle.setAttribute("aria-expanded", String(isOpen));
        });
    }

    updateCartCount();
    displayCart();

    document.querySelectorAll(".addToCart").forEach(function (button) {
        button.addEventListener("click", function () {
            cartItems.push({
                name: button.dataset.name,
                price: Number(button.dataset.price)
            });
            saveCart();
            button.textContent = "Added to Cart";
        });
    });

    document.querySelectorAll("#brandFilter, #moodFilter").forEach(function (filter) {
        filter.addEventListener("change", function () {
            const brandFilter = document.querySelector("#brandFilter");
            const moodFilter = document.querySelector("#moodFilter");
            const selectedBrand = brandFilter ? brandFilter.value : "all";
            const selectedMood = moodFilter ? moodFilter.value : "all";

            document.querySelectorAll(".product").forEach(function (product) {
                const brandMatches = selectedBrand === "all" || product.dataset.brand === selectedBrand;
                const moodMatches = selectedMood === "all" || product.dataset.mood === selectedMood;
                product.hidden = !(brandMatches && moodMatches);
            });
        });
    });

    const suggestButton = document.querySelector("#suggestLayerButton");
    if (suggestButton) {
        suggestButton.addEventListener("click", suggestLayer);
    }

    const quiz = document.querySelector("#perfumeQuiz");
    if (quiz) {
        quiz.addEventListener("submit", function (event) {
            event.preventDefault();
            const mood = document.querySelector("#quizMood").value;
            const occasion = document.querySelector("#quizOccasion").value;
            const strength = document.querySelector("#quizStrength").value;
            let recommendation;

            if (mood === "fresh") {
                recommendation = occasion === "special" ? "Citrus Bloom" : "Blue Ocean";
            } else if (mood === "floral") {
                recommendation = strength === "bold" ? "Velvet Rose" : "Musk Rose";
            } else {
                recommendation = strength === "light" ? "Amber Wood" : "Oud Zafraan";
            }

            document.querySelector("#quizResult").textContent =
                "Your suggested fragrance is " + recommendation + ". Explore it in our collection!";
        });
    }

    const contactForm = document.querySelector("#contactForm");
    if (contactForm) {
        contactForm.addEventListener("submit", function (event) {
        event.preventDefault();

        const name = document.querySelector("#contactName").value.trim();
        const email = document.querySelector("#contactEmail").value.trim();
        const message = document.querySelector("#contactMessage").value.trim();
        const subject = encodeURIComponent("NOBLE PERFUMES website enquiry");
        const body = encodeURIComponent("Name: " + name + "\nEmail: " + email + "\n\n" + message);

        window.location.href = "mailto:nabeelurrahman2007@gmail.com?subject=" + subject + "&body=" + body;
        });
    }

    const cartItemsElement = document.querySelector("#cartItems");
    if (cartItemsElement) {
        cartItemsElement.addEventListener("click", function (event) {
            const removeButton = event.target.closest(".removeItem");
            if (!removeButton) {
                return;
            }
            cartItems.splice(Number(removeButton.dataset.index), 1);
            saveCart();
            displayCart();
        });
    }

    const checkoutFormElement = document.querySelector("#checkoutForm");
    if (checkoutFormElement) {
        checkoutFormElement.addEventListener("submit", function (event) {
            event.preventDefault();

            const phone = document.querySelector("#checkoutPhone").value.trim();
            const checkoutMessage = document.querySelector("#checkoutMessage");

            if (cartItems.length === 0) {
                checkoutMessage.textContent = "Please add a fragrance to your cart first.";
                return;
            }

            if (phone.length < 7) {
                checkoutMessage.textContent = "Please enter a phone number with at least 7 characters.";
                return;
            }

            cartItems = [];
            saveCart();
            displayCart();
            checkoutMessage.textContent = "Order placed successfully";
            checkoutFormElement.reset();
        });
    }
});

function saveCart() {
    localStorage.setItem("noblePerfumesCart", JSON.stringify(cartItems));
    updateCartCount();
}

function updateCartCount() {
    document.querySelectorAll(".cartCount").forEach(function (counter) {
        counter.textContent = cartItems.length;
    });
}

function displayCart() {
    const cartList = document.querySelector("#cartItems");
    if (!cartList) {
        return;
    }

    cartList.replaceChildren();

    if (cartItems.length === 0) {
        cartList.textContent = "Your cart is empty";
        const cartTotal = document.querySelector("#cartTotal");
        if (cartTotal) {
            cartTotal.textContent = "Total: Rs. 0";
        }
        return;
    }

    let totalPrice = 0;

    for (let i = 0; i < cartItems.length; i++) {
        totalPrice = totalPrice + cartItems[i].price;
        const cartRow = document.createElement("div");
        cartRow.className = "cart-row";
        const itemText = document.createElement("p");
        itemText.textContent = cartItems[i].name + " - " + formatPrice(cartItems[i].price);
        const removeButton = document.createElement("button");
        removeButton.type = "button";
        removeButton.className = "removeItem";
        removeButton.dataset.index = i;
        removeButton.textContent = "Remove";
        cartRow.append(itemText, removeButton);
        cartList.appendChild(cartRow);
    }

    const cartTotal = document.querySelector("#cartTotal");
    if (cartTotal) {
        cartTotal.textContent = "Total: " + formatPrice(totalPrice);
    }
}

function formatPrice(price) {
    return "Rs. " + price.toLocaleString();
}

function suggestLayer() {
    const first = document.querySelector("#firstPerfume").value;
    const second = document.querySelector("#secondPerfume").value;
    const result = document.querySelector("#layerResult");

    if (first === "" || second === "") {
        result.textContent = "Please select both fragrance profiles first.";
        return;
    }

    if (first === second) {
        result.textContent = "Try pairing " + first + " with a different profile for more contrast.";
        return;
    }

    const pair = [first, second].sort().join("-");
    const suggestions = {
        "Amber-Oud": "Oud + Amber: deep, warm and luxurious.",
        "Oud-Rose": "Oud + Rose: woody and elegant.",
        "Musk-Oud": "Oud + Musk: smooth and balanced.",
        "Citrus-Oud": "Citrus + Oud: fresh with a deep woody character.",
        "Amber-Rose": "Amber + Rose: warm and softly floral.",
        "Musk-Rose": "Musk + Rose: gentle and elegant.",
        "Amber-Citrus": "Amber + Citrus: bright and warm.",
        "Citrus-Rose": "Citrus + Rose: fresh and floral.",
        "Amber-Musk": "Amber + Musk: soft warmth with a clean finish.",
        "Citrus-Musk": "Citrus + Musk: clean and refreshing."
    };

    result.textContent = suggestions[pair];
}
