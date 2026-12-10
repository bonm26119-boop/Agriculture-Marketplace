const searchInput = document.getElementById("searchInput");
const categoryFilter = document.getElementById("categoryFilter");
const productContainer = document.getElementById("productContainer");
const emptyState = document.getElementById("emptyState");
const cartBtn = document.getElementById("cartBtn");
const cartCount = document.getElementById("cartCount");
const cartOverlay = document.getElementById("cartOverlay");
const cartClose = document.getElementById("cartClose");
const cartItems = document.getElementById("cartItems");
const cartTotal = document.getElementById("cartTotal");
const clearCart = document.getElementById("clearCart");
const themeToggle = document.getElementById("themeToggle");
const themeIcon = document.getElementById("themeIcon");
const themeLabel = document.getElementById("themeLabel");
const languageSelect = document.getElementById("languageSelect");
const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");
const toast = document.getElementById("toast");

const storedCart = JSON.parse(localStorage.getItem("agriCart") || "[]");
let cart = storedCart.reduce((items, item) => {
    const existing = items.find(entry => entry.name === item.name);
    if (existing) {
        existing.quantity = (existing.quantity || 1) + (item.quantity || 1);
    } else {
        items.push({ name: item.name, price: Number(item.price), quantity: item.quantity || 1 });
    }
    return items;
}, []);
saveCart();
let toastTimer;

const translations = {
    en: {
        home: "Home", products: "Products", about: "About", contact: "Contact", cart: "Cart",
        languageLabel: "Language", themeLabel: "Color theme",
        dark: "Dark Mode", light: "Light Mode", heroLabel: "From local farms to your table",
        heroTitle: "Fresh Products From Farmers to You",
        heroText: "Buy fresh agricultural products directly from local farmers at affordable prices.",
        explore: "Explore Products", search: "Search agricultural products...",
        all: "All Categories", vegetables: "Vegetables", fruits: "Fruits", grains: "Grains",
        pulses: "Pulses", oilseeds: "Oilseeds", coffee: "Coffee",
        productTitle: "Our Agricultural Products", add: "Add to Cart", cartTitle: "Your Cart",
        total: "Total", clearCart: "Clear Cart", emptyCart: "Your cart is empty",
        noResults: "No products match your search.", aboutLabel: "OUR MISSION",
        aboutTitle: "Connecting Farmers and Customers",
        aboutText: "AgriMarket is an agriculture marketplace designed to connect Ethiopian farmers directly with customers.",
        feature1: "Supporting Farmers", feature2: "Easy Shopping", feature3: "Fresh Products",
        contactLabel: "GET IN TOUCH", contactTitle: "Contact AgriMarket",
        contactText: "Have questions about agricultural products or selling through our marketplace? Contact us.",
        emailLabel: "Email", phoneLabel: "Phone", locationLabel: "Location",
        footer: "© 2026 AgriMarket. Agriculture Production Marketplace System.",
        category: "Category", price: "Price"
    },
    am: {
        home: "መነሻ", products: "ምርቶች", about: "ስለ እኛ", contact: "ያግኙን", cart: "ጋሪ",
        languageLabel: "ቋንቋ", themeLabel: "የቀለም ሁነታ",
        dark: "ጨለማ ሁነታ", light: "ብርሃን ሁነታ", heroLabel: "ከአካባቢው እርሻ ወደ ጠረጴዛዎ",
        heroTitle: "ከገበሬዎች ትኩስ ምርቶች ወደ እርስዎ",
        heroText: "ትኩስ የግብርና ምርቶችን በተመጣጣኝ ዋጋ በቀጥታ ከአካባቢው ገበሬዎች ይግዙ።",
        explore: "ምርቶችን ይመልከቱ", search: "የግብርና ምርቶችን ይፈልጉ...",
        all: "ሁሉም ምድቦች", vegetables: "አትክልቶች", fruits: "ፍራፍሬዎች", grains: "እህሎች",
        pulses: "ጥራጥሬዎች", oilseeds: "የዘይት እህሎች", coffee: "ቡና",
        productTitle: "የግብርና ምርቶቻችን", add: "ወደ ጋሪ ጨምር", cartTitle: "ጋሪዎ",
        total: "ጠቅላላ", clearCart: "ጋሪውን አጽዳ", emptyCart: "ጋሪዎ ባዶ ነው",
        noResults: "ምንም ምርት አልተገኘም።", aboutLabel: "ተልእኳችን",
        aboutTitle: "ገበሬዎችን ከደንበኞች ማገናኘት",
        aboutText: "AgriMarket የኢትዮጵያ ገበሬዎችን ከደንበኞች በቀጥታ የሚያገናኝ የግብርና ገበያ ነው።",
        feature1: "ገበሬዎችን መደገፍ", feature2: "ቀላል ግዢ", feature3: "ትኩስ ምርቶች",
        contactLabel: "ያግኙን", contactTitle: "AgriMarketን ያግኙ",
        contactText: "ስለ ግብርና ምርቶች ወይም ሽያጭ ጥያቄ ካለዎት ያግኙን።",
        emailLabel: "ኢሜይል", phoneLabel: "ስልክ", locationLabel: "አድራሻ",
        footer: "© 2026 AgriMarket። የግብርና ምርት ገበያ ስርዓት።",
        category: "ምድብ", price: "ዋጋ"
    },
    om: {
        home: "Mana", products: "Oomishaalee", about: "Waa'ee Keenya", contact: "Nu Qunnamaa", cart: "Gaarii",
        languageLabel: "Afaan", themeLabel: "Haala halluu",
        dark: "Haala Dukkanaa", light: "Haala Ifaa", heroLabel: "Qonna naannoo irraa gara maaddiitti",
        heroTitle: "Oomisha Qonnaan Bultootaa Haaraa Gara Keessan",
        heroText: "Oomisha qonnaa haaraa gatii madaalawaan qonnaan bultoota naannoo irraa kallattiin bitadhaa.",
        explore: "Oomishaalee Ilaalaa", search: "Oomisha qonnaa barbaadaa...",
        all: "Ramaddii Hunda", vegetables: "Kuduraalee", fruits: "Fuduraalee", grains: "Midhaan",
        pulses: "Baala Midhaan", oilseeds: "Sanyii Zayitii", coffee: "Buna",
        productTitle: "Oomishaalee Qonnaa Keenya", add: "Gaarii Keessatti Dabali", cartTitle: "Gaarii Keessan",
        total: "Ida'ama", clearCart: "Gaarii Haqi", emptyCart: "Gaariin keessan duwwaadha",
        noResults: "Oomishni barbaadame hin argamne.", aboutLabel: "ERGAMA KEENYA",
        aboutTitle: "Qonnaan Bultoota fi Maamiltoota Walitti Qabsiisuu",
        aboutText: "AgriMarket gabaa oomisha qonnaa qonnaan bultoota Itoophiyaa maamiltootaatti kallattiin walitti qabu.",
        feature1: "Qonnaan Bultoota Deggeruu", feature2: "Bittaa Salphaa", feature3: "Oomisha Haaraa",
        contactLabel: "NU QUNNAMAA", contactTitle: "AgriMarket Qunnamaa",
        contactText: "Oomisha qonnaa ykn gurgurtaa irratti gaaffii qabduu? Nu qunnamaa.",
        emailLabel: "Imeelii", phoneLabel: "Bilbila", locationLabel: "Bakka",
        footer: "© 2026 AgriMarket. Sirna Gabaa Oomisha Qonnaa.",
        category: "Ramaddii", price: "Gatii"
    }
};

const productNames = {
    en: ["Fresh Tomatoes", "Fresh Potatoes", "Red Onions", "Cabbage", "Bananas", "Apples", "Oranges", "Mangoes", "Wheat", "Maize", "Teff", "Red Beans", "Chickpeas", "Sesame Seeds", "Niger Seeds (Nug)", "Ethiopian Coffee"],
    am: ["ትኩስ ቲማቲም", "ትኩስ ድንች", "ቀይ ሽንኩርት", "ጎመን", "ሙዝ", "ፖም", "ብርቱካን", "ማንጎ", "ስንዴ", "በቆሎ", "ጤፍ", "ቀይ ባቄላ", "ሽምብራ", "ሰሊጥ", "ኑግ", "የኢትዮጵያ ቡና"],
    om: ["Timaatima Haaraa", "Dinichaa Haaraa", "Shunkurtii Diimaa", "Raafuu", "Muuzii", "Apilii", "Burtukaana", "Maangoo", "Qamadii", "Boqqolloo", "Xaafii", "Baaqela Diimaa", "Shumburaa", "Saliitii", "Nuugii", "Buna Itoophiyaa"]
};

function applyFilters() {
    const term = searchInput.value.trim().toLowerCase();
    const category = categoryFilter.value;
    let visibleCount = 0;

    document.querySelectorAll(".product-card").forEach(card => {
        const matchesName = card.querySelector("h3").textContent.toLowerCase().includes(term);
        const matchesCategory = category === "all" || card.dataset.category === category;
        const visible = matchesName && matchesCategory;
        card.hidden = !visible;
        if (visible) visibleCount++;
    });

    emptyState.hidden = visibleCount !== 0;
}

function saveCart() {
    localStorage.setItem("agriCart", JSON.stringify(cart));
}

function showToast(message) {
    toast.textContent = message;
    toast.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toast.classList.remove("show"), 2200);
}

function updateCart() {
    const itemCount = cart.reduce((sum, item) => sum + item.quantity, 0);
    cartCount.textContent = itemCount;
    const total = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);
    cartTotal.textContent = `${total} ETB`;

    cartItems.replaceChildren();
    if (cart.length === 0) {
        const empty = document.createElement("p");
        empty.className = "cart-empty";
        empty.textContent = translations[languageSelect.value].emptyCart;
        cartItems.appendChild(empty);
        return;
    }

    cart.forEach((item, index) => {
        const row = document.createElement("div");
        row.className = "cart-item";
        row.innerHTML = `
            <div class="cart-item-info">
                <span>${item.name}</span>
                <strong>${item.price * item.quantity} ETB</strong>
            </div>
            <div class="quantity-control" aria-label="Quantity for ${item.name}">
                <button type="button" data-quantity="-1" data-index="${index}" aria-label="Decrease ${item.name} quantity">-</button>
                <span>${item.quantity}</span>
                <button type="button" data-quantity="1" data-index="${index}" aria-label="Increase ${item.name} quantity">+</button>
            </div>
            <button type="button" class="cart-remove" data-remove="${index}" aria-label="Remove ${item.name}">&times;</button>
        `;
        cartItems.appendChild(row);
    });
}

function openCart() {
    cartOverlay.hidden = false;
    document.body.classList.add("drawer-open");
    cartClose.focus();
}

function closeCart() {
    cartOverlay.hidden = true;
    document.body.classList.remove("drawer-open");
    cartBtn.focus();
}

function changeLanguage(language) {
    const t = translations[language];
    document.documentElement.lang = language;
    document.querySelectorAll("[data-i18n]").forEach(element => {
        if (t[element.dataset.i18n]) element.textContent = t[element.dataset.i18n];
    });

    searchInput.placeholder = t.search;
    emptyState.textContent = t.noResults;

    ["all", "vegetables", "fruits", "grains", "pulses", "oilseeds", "coffee"].forEach((key, index) => {
        categoryFilter.options[index].text = t[key];
    });

    document.querySelectorAll(".product-card").forEach((card, index) => {
        card.querySelector("h3").textContent = productNames[language][index];
        card.querySelector("[data-category-label]").textContent = `${t.category}: ${t[card.dataset.category]}`;
        card.querySelector("[data-price-label]").textContent = `${t.price}: ${card.dataset.price} ETB / kg`;
        card.querySelector(".add-to-cart").textContent = t.add;
    });

    const isDark = document.body.classList.contains("dark-mode");
    themeLabel.textContent = isDark ? t.light : t.dark;
    themeIcon.textContent = isDark ? "☀" : "☾";
    themeToggle.setAttribute("aria-label", t.themeLabel);
    themeToggle.setAttribute("aria-pressed", String(isDark));
    themeToggle.title = isDark ? t.light : t.dark;
    localStorage.setItem("agriLanguage", language);
    updateCart();
}

searchInput.addEventListener("input", applyFilters);
categoryFilter.addEventListener("change", applyFilters);

productContainer.addEventListener("click", event => {
    const button = event.target.closest(".add-to-cart");
    if (!button) return;
    const card = button.closest(".product-card");
    const item = {
        name: card.querySelector("h3").textContent,
        price: Number(card.dataset.price)
    };
    const existing = cart.find(entry => entry.name === item.name);
    if (existing) {
        existing.quantity += 1;
    } else {
        cart.push({ ...item, quantity: 1 });
    }
    saveCart();
    updateCart();
    showToast(`${item.name} added to cart`);
});

cartBtn.addEventListener("click", openCart);
cartClose.addEventListener("click", closeCart);
cartOverlay.addEventListener("click", event => {
    if (event.target === cartOverlay) closeCart();
});

cartItems.addEventListener("click", event => {
    const removeButton = event.target.closest("[data-remove]");
    const quantityButton = event.target.closest("[data-quantity]");

    if (removeButton) {
        cart.splice(Number(removeButton.dataset.remove), 1);
    } else if (quantityButton) {
        const index = Number(quantityButton.dataset.index);
        cart[index].quantity += Number(quantityButton.dataset.quantity);
        if (cart[index].quantity < 1) cart.splice(index, 1);
    } else {
        return;
    }

    saveCart();
    updateCart();
});

clearCart.addEventListener("click", () => {
    cart = [];
    saveCart();
    updateCart();
});

themeToggle.addEventListener("click", () => {
    document.body.classList.toggle("dark-mode");
    const theme = document.body.classList.contains("dark-mode") ? "dark" : "light";
    localStorage.setItem("agriTheme", theme);
    changeLanguage(languageSelect.value);
});

languageSelect.addEventListener("change", () => changeLanguage(languageSelect.value));

menuToggle.addEventListener("click", () => {
    const open = navLinks.classList.toggle("open");
    menuToggle.setAttribute("aria-expanded", String(open));
});

navLinks.addEventListener("click", event => {
    if (event.target.matches("a")) {
        navLinks.classList.remove("open");
        menuToggle.setAttribute("aria-expanded", "false");
    }
});

document.querySelectorAll(".product-card img").forEach(image => {
    image.loading = "lazy";
    image.decoding = "async";
    image.addEventListener("error", () => {
        image.classList.add("image-error");
        image.alt = "Product image unavailable";
        image.removeAttribute("src");
    });
});

document.addEventListener("keydown", event => {
    if (event.key === "Escape" && !cartOverlay.hidden) closeCart();
});

const savedTheme = localStorage.getItem("agriTheme");
if (savedTheme === "dark") document.body.classList.add("dark-mode");

const savedLanguage = localStorage.getItem("agriLanguage") || "en";
languageSelect.value = savedLanguage;
changeLanguage(savedLanguage);
updateCart();
