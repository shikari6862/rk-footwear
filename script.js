document.addEventListener("DOMContentLoaded", () => {
    const whatsappNumber = "919464119117";
    const FEATURED_COUNT = 4;
    const homeGrid = document.querySelector("#featured-products");
    const catalogGrid = document.querySelector("#all-products");
    const grid = catalogGrid || homeGrid;
    const search = document.querySelector("#product-search");
    const sort = document.querySelector("#product-sort");
    const filters = document.querySelector("#product-categories");
    const resultCount = document.querySelector("#product-results");
    let products = [];
    let activeCategory = "all";

    const escapeHTML = value => String(value ?? "").replace(/[&<>"']/g, char => ({
        "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#039;"
    })[char]);

    function categoryOf(product) {
        const savedCategory = product.category || product.type || product.collection;
        if (savedCategory) {
            const category = String(savedCategory).trim();
            if (/^formals?$/i.test(category)) return "Formals";
            if (/^occasionals?$/i.test(category)) return "Occasionals";
            return category;
        }

        const text = `${product.name} ${product.description}`.toLowerCase();
        if (/loafer|moccasin/.test(text)) return "Loafers";
        if (/boot|chelsea/.test(text)) return "Boots";
        if (/sneaker|trainer|casual/.test(text)) return "Casual";
        if (/formal|oxford|derby|brogue|monk/.test(text)) return "Formals";
        return "Signature styles";
    }

    function drawFilters() {
        if (!filters) return;
        const categories = ["Formals", "Occasionals"];
        const options = ["all", ...categories];
        filters.innerHTML = options.map(category => {
            const label = category === "all" ? "All products" : category;
            const active = category === activeCategory;
            return `<button class="category-chip${active ? " is-active" : ""}"
                data-category="${escapeHTML(category)}" aria-pressed="${active}">${escapeHTML(label)}</button>`;
        }).join("");
    }

    function card(product) {
        const name = escapeHTML(product.name);
        const image = escapeHTML(product.image_url);
        const description = escapeHTML(product.description);
        const category = escapeHTML(categoryOf(product));
        const price = Number(product.price);
        const displayPrice = Number.isFinite(price) ? price.toLocaleString("en-IN") : "Price unavailable";
        const sizes = Array.isArray(product.sizes) && product.sizes.length
            ? product.sizes
            : ["6", "7", "8", "9", "10"];
        const sizeOptions = sizes.map(size => {
            const safeSize = escapeHTML(size);
            return `<option value="${safeSize}">UK ${safeSize}</option>`;
        }).join("");

        return `<article class="product-card" data-product="${name}">
            <div class="product-image"><img src="${image}" alt="${name}" loading="lazy"></div>
            <div class="product-details">
                <p class="product-category">${category}</p>
                <h3>${name}</h3>
                <p>${description}</p>
                <h4>₹${displayPrice}</h4>
                <label>Select Shoe Size</label>
                <select class="product-size" aria-label="Select shoe size for ${name}" required>
                    <option value="" selected disabled>Choose your size</option>${sizeOptions}
                </select>
                <button type="button" class="product-enquiry">Enquire Now</button>
            </div>
        </article>`;
    }

    function showProducts() {
        if (!grid) return;
        const query = search ? search.value.trim().toLowerCase() : "";
        let shown = products;

        if (catalogGrid) {
            shown = products.filter(product => {
                const category = categoryOf(product);
                const text = `${product.name} ${product.description} ${category}`.toLowerCase();
                return (activeCategory === "all" || category === activeCategory) && text.includes(query);
            });

            if (sort && sort.value === "price-ascending") {
                shown.sort((a, b) => Number(a.price) - Number(b.price));
            } else if (sort && sort.value === "price-descending") {
                shown.sort((a, b) => Number(b.price) - Number(a.price));
            } else if (sort && sort.value === "name-ascending") {
                shown.sort((a, b) => String(a.name).localeCompare(String(b.name)));
            }
        } else {
            shown = products.slice(0, FEATURED_COUNT);
        }

        if (resultCount) resultCount.textContent = `${shown.length} product${shown.length === 1 ? "" : "s"} found`;
        grid.innerHTML = shown.length
            ? shown.map(card).join("")
            : '<p class="empty-state">No products match your filters.</p>';
    }

    async function loadProducts() {
        if (!grid) return;
        grid.innerHTML = '<p class="empty-state">Loading our collection...</p>';

        try {
            const { data, error } = await supabaseClient
                .from("products")
                .select("*")
                .eq("is_available", true)
                .order("created_at", { ascending: true });
            if (error) throw error;

            products = data || [];
            drawFilters();
            showProducts();
        } catch (error) {
            console.error("Could not load products:", error);
            grid.innerHTML = '<p class="empty-state">The collection is unavailable right now.</p>';
            if (resultCount) resultCount.textContent = "Please try again later.";
        }
    }

    if (search) search.addEventListener("input", showProducts);
    if (sort) sort.addEventListener("change", showProducts);
    if (filters) filters.addEventListener("click", event => {
        const chip = event.target.closest("[data-category]");
        if (!chip) return;
        activeCategory = chip.dataset.category;
        drawFilters();
        showProducts();
    });

    if (grid) grid.addEventListener("click", event => {
        const button = event.target.closest(".product-enquiry");
        if (!button) return;
        const product = button.closest(".product-card");
        const size = product.querySelector(".product-size");
        if (!size.value) {
            alert("Please select your shoe size first.");
            size.focus();
            return;
        }
        const message = encodeURIComponent(`Hello RK Footwear!\n\nI'm interested in: ${product.dataset.product}\nMy shoe size is: UK ${size.value}\n\nPlease share more details.`);
        window.open(`https://wa.me/${whatsappNumber}?text=${message}`, "_blank");
    });

    document.querySelectorAll('a[href^="#"]').forEach(link => link.addEventListener("click", event => {
        const href = link.getAttribute("href");
        if (!href || href === "#") return;
        const target = document.querySelector(href);
        if (target) {
            event.preventDefault();
            target.scrollIntoView({ behavior: "smooth" });
        }
    }));

    const header = document.querySelector(".header");
    if (header) window.addEventListener("scroll", () => {
        header.style.boxShadow = window.scrollY > 50 ? "0 4px 15px rgba(0, 0, 0, 0.2)" : "none";
    });

    document.querySelectorAll(".contact-content a").forEach(button => button.addEventListener("click", event => {
        event.preventDefault();
        const message = encodeURIComponent("Hello RK Footwear! I would like to enquire about your shoes.");
        window.open(`https://wa.me/${whatsappNumber}?text=${message}`, "_blank");
    }));

    loadProducts();
});
