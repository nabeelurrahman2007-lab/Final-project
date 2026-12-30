let cartItems = JSON.parse(localStorage.getItem("noblePerfumesCart")) || [];

$(document).ready(function () {
    updateCartCount();
    displayCart();

    $(".addToCart").on("click", function () {
        const productName = $(this).data("name");
        const productPrice = Number($(this).data("price"));

        cartItems.push({ name: productName, price: productPrice });
        saveCart();
        $(this).text("Added to Cart");
    });

    $("#brandFilter, #moodFilter").on("change", function () {
        const selectedBrand = $("#brandFilter").val();
        const selectedMood = $("#moodFilter").val();

        $(".product").each(function () {
            const product = $(this);
            const brandMatches = selectedBrand === "all" || product.data("brand") === selectedBrand;
            const moodMatches = selectedMood === "all" || product.data("mood") === selectedMood;

            if (brandMatches && moodMatches) {
                product.show();
            } else {
                product.hide();
            }
        });
    });

    $("#suggestLayerButton").on("click", suggestLayer);

    $("#perfumeQuiz").on("submit", function (event) {
        event.preventDefault();

        const mood = $("#quizMood").val();
        const occasion = $("#quizOccasion").val();
        const strength = $("#quizStrength").val();
        let recommendation;

        if (mood === "fresh") {
            recommendation = occasion === "special" ? "Citrus Bloom" : "Blue Ocean";
        } else if (mood === "floral") {
            recommendation = strength === "bold" ? "Velvet Rose" : "Musk Rose";
        } else {
            recommendation = strength === "light" ? "Amber Wood" : "Oud Zafraan";
        }

        $("#quizResult").text("Your suggested fragrance is " + recommendation + ". Explore it in our collection!");
    });

    $("#contactForm").on("submit", function (event) {
        event.preventDefault();

        const name = $("#contactName").val().trim();
        const email = $("#contactEmail").val().trim();
        const message = $("#contactMessage").val().trim();
        const subject = encodeURIComponent("NOBLE PERFUMES website enquiry");
        const body = encodeURIComponent("Name: " + name + "\nEmail: " + email + "\n\n" + message);

        window.location.href = "mailto:nabeelurrahman2007@gmail.com?subject=" + subject + "&body=" + body;
    });

    $("#cartItems").on("click", ".removeItem", function () {
        const itemIndex = Number($(this).data("index"));
        cartItems.splice(itemIndex, 1);
        saveCart();
        displayCart();
    });

    $("#checkoutForm").on("submit", function (event) {
        event.preventDefault();

        const phone = $("#checkoutPhone").val().trim();
        const checkoutMessage = $("#checkoutMessage");

        if (cartItems.length === 0) {
            checkoutMessage.text("Please add a fragrance to your cart first.");
            return;
        }

        if (phone.length < 7) {
            checkoutMessage.text("Please enter a phone number with at least 7 characters.");
            return;
        }

        cartItems = [];
        saveCart();
        displayCart();
        checkoutMessage.text("Order placed successfully");
        this.reset();
    });
});

function saveCart() {
    localStorage.setItem("noblePerfumesCart", JSON.stringify(cartItems));
    updateCartCount();
}

function updateCartCount() {
    $(".cartCount").text(cartItems.length);
}

function displayCart() {
    const cartList = $("#cartItems");

    if (cartList.length === 0) {
        return;
    }

    cartList.empty();

    if (cartItems.length === 0) {
        cartList.text("Your cart is empty");
        $("#cartTotal").text("Total: Rs. 0");
        return;
    }

    let totalPrice = 0;

    for (let i = 0; i < cartItems.length; i++) {
        totalPrice = totalPrice + cartItems[i].price;

        const cartRow = $("<div>").addClass("cart-row");
        const itemText = $("<p>").text(cartItems[i].name + " - " + formatPrice(cartItems[i].price));
        const removeButton = $("<button>")
            .attr("type", "button")
            .addClass("removeItem")
            .attr("data-index", i)
            .text("Remove");

        cartRow.append(itemText);
        cartRow.append(removeButton);
        cartList.append(cartRow);
    }

    $("#cartTotal").text("Total: " + formatPrice(totalPrice));
}

function formatPrice(price) {
    return "Rs. " + price.toLocaleString();
}

function suggestLayer() {
    const first = $("#firstPerfume").val();
    const second = $("#secondPerfume").val();
    const result = $("#layerResult");

    if (first === "" || second === "") {
        result.text("Please select both fragrance profiles first.");
        return;
    }

    if (first === second) {
        result.text("Try pairing " + first + " with a different profile for more contrast.");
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

    result.text(suggestions[pair]);
}
