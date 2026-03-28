let cart = [];
let total = 0;

function addToCart(name, price) {
    cart.push({ name, price });
    total += price;
    updateCart();
}

function updateCart() {
    let cartList = document.getElementById("cart");
    cartList.innerHTML = "";

    cart.forEach(item => {
        let li = document.createElement("li");
        li.textContent = item.name + " - ₹" + item.price;
        cartList.appendChild(li);
    });

    document.getElementById("total").textContent = total;
}

function placeOrder() {
    if (cart.length === 0) {
        alert("Cart is empty!");
        return;
    }

    alert("Order Placed 🍕");
    setTimeout(() => alert("Preparing..."), 2000);
    setTimeout(() => alert("Out for Delivery 🚚"), 4000);
    setTimeout(() => alert("Delivered ✅"), 6000);

    cart = [];
    total = 0;
    updateCart();
}