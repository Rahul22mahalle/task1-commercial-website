document.getElementById("theme-toggle").addEventListener("click", () => {
    document.body.classList.toggle("dark");
    const btn = document.getElementById("theme-toggle");
    btn.textContent = document.body.classList.contains("dark") ? "☀ Light Mode" : "🌙 Dark Mode";
});
const cartButtons = document.querySelectorAll(".add-to-cart");
const popup = document.getElementById("cart-popup");
const closeBtn = document.getElementById("close-popup");

cartButtons.forEach(button => {
    button.addEventListener("click", () => {
        popup.style.display = "flex";
        popup.style.animation = "fadeIn 0.5s ease-in-out";
        setTimeout(() => {
            popup.style.display = "none";
        }, 3000);
    });
});

closeBtn.addEventListener("click", () => {
    popup.style.display = "none";
});
document.getElementById("search-box").addEventListener("keyup", function () {
    let filter = this.value.toLowerCase();
    let products = document.querySelectorAll(".product-card");
    products.forEach(product => {
        let title = product.querySelector("h2").textContent.toLowerCase();
        product.style.display = title.includes(filter) ? "" : "none";
    });
});
