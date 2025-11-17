// Inject Debug Panel Script
(function() {
    const debugPanelScript = document.createElement("script");
    debugPanelScript.src = "./scripts/debug-panel.js";
    document.body.appendChild(debugPanelScript);

    const apiSimScript = document.createElement("script");
    apiSimScript.src = "./scripts/api-simulator.js";
    document.body.appendChild(apiSimScript);

    const merchantIssueScript = document.createElement("script");
    merchantIssueScript.src = "./scripts/merchant-issue-simulator.js";
    document.body.appendChild(merchantIssueScript);
})();

// Load Products
fetch("./assets/products.json")
    .then(res => res.json())
    .then(products => {
        const container = document.getElementById("product-container");
        container.innerHTML = "";

        products.forEach(product => {
            const card = document.createElement("div");
            card.className = "product-card";

            card.innerHTML = `
                <img src="${product.image}">
                <h3>${product.title}</h3>
                <p>₹${product.price}</p>
                <button onclick="addToCart('${product.id}')">Add to Cart</button>
            `;
            container.appendChild(card);
        });
    })
    .catch(err => {
        logError("Product Load Failed", err);
    });

// Add to cart
function addToCart(id) {
    logInfo("Add to Cart Clicked", { productId: id });

    simulateAPIRequest(`/cart/add/${id}`)
        .then(res => logSuccess("Item Added Successfully", res))
        .catch(err => logError("Add to Cart Failed", err));
}
