// Sélecteurs
const addButtons = document.querySelectorAll(".add");
const cartContainer = document.querySelector(".commande");
const cartTitle = document.querySelector(".commande .title2");
const emptyMessage = document.querySelector(".commande .empty").nextElementSibling;
const emptyImage = document.querySelector(".commande .empty");
const validationSection = document.querySelector(".Validation");
const startNewOrder = document.querySelector(".start");

let cartCount = 0; // Pour le compteur du panier

// Créer un élément de commande dans le panier
function createCartItem(name, price) {
    const li = document.createElement("div");
    li.classList.add("cart-item");
    li.style.display = "flex";
    li.style.justifyContent = "space-between";
    li.style.alignItems = "center";
    li.style.margin = "10px 0";

    li.innerHTML = `
        <input type="checkbox" class="select-order">
        <span style="flex:1; margin-left:5px;">${name} - <strong>${price}</strong></span>
        <button class="remove" style="background:red; color:#fff; border:none; border-radius:5px; padding:3px 7px; cursor:pointer;">X</button>
    `;

    // Supprimer l'élément
    li.querySelector(".remove").addEventListener("click", () => {
        li.remove();
        cartCount--;
        updateCartTitle();
        checkEmptyCart();
    });

    return li;
}

// Mettre à jour le titre "Your Cart (x)"
function updateCartTitle() {
    cartTitle.textContent = `Your Cart (${cartCount})`;
}

// Vérifier si le panier est vide
function checkEmptyCart() {
    if (cartCount === 0) {
        emptyImage.style.display = "block";
        emptyMessage.style.display = "block";
    } else {
        emptyImage.style.display = "none";
        emptyMessage.style.display = "none";
    }
}

// Ajouter un produit au panier
addButtons.forEach(button => {
    button.addEventListener("click", function () {
        const product = this.closest(".gateau");
        const name = product.querySelector(".nom").textContent;
        const price = product.querySelector(".prix").textContent;

        const item = createCartItem(name, price);
        cartContainer.appendChild(item);

        cartCount++;
        updateCartTitle();
        checkEmptyCart();
    });
});

// Bouton de confirmation groupée
const confirmButton = document.createElement("button");
confirmButton.textContent = "Confirm Selected";
confirmButton.style.margin = "15px 0";
confirmButton.style.padding = "8px";
confirmButton.style.background = "green";
confirmButton.style.color = "#fff";
confirmButton.style.border = "none";
confirmButton.style.borderRadius = "5px";
confirmButton.style.cursor = "pointer";
cartContainer.appendChild(confirmButton);

// Quand on clique sur confirmer
confirmButton.addEventListener("click", () => {
    const selected = cartContainer.querySelectorAll(".select-order:checked");
    if (selected.length > 0) {
        validationSection.style.display = "block";
        document.querySelector(".firstsection").style.display = "none";
    } else {
        alert("Please select at least one order to confirm.");
    }
});

// Démarrer une nouvelle commande
startNewOrder.addEventListener("click", () => {
    validationSection.style.display = "none";
    document.querySelector(".firstsection").style.display = "flex";
    cartContainer.querySelectorAll(".cart-item").forEach(item => item.remove());
    cartCount = 0;
    updateCartTitle();
    checkEmptyCart();
});

// Initial check
checkEmptyCart();
