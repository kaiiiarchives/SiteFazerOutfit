const products = {
    camisas: [
        { name: "Camisa Kirby x Bjork", image: "camisas/KirbyBjork.jpg" },
        { name: "Camisa Stop Being Dumb", image: "camisas/SBD.jpg" }
    ],
    blusas: [
        { name: "Corta Vento Vermelho", image: "blusas/CortaVento.jpg" },
    ],
    calcas: [
        { name: "Baggy Cinza Azulada", image: "calças/BaggyCinzaAzulado.jpg" },
        { name: "Baggy Clara com 3 Listras", image: "calças/BaggyClara3Listras.jpg" }
    ],
    tênis: [
        { name: "PrandaPrank Branco e Rosa", image: "tênis/PandaPrank.jpg" },
        { name: "Adidas Spezial Verde", image: "tênis/SpezialVerde.jpg" }
    ],
    jorts: [
        { name: "Jorts Lavado", image: "jorts/JortsLavado.jpg" },
        { name: "Jorts Preto", image: "jorts/JortsPreto.jpg" }
    ]
};

function showCategory(category, event) {
    document.querySelectorAll('.tabs button').forEach(btn => btn.classList.remove('active'));
    if (event) {
        event.target.classList.add('active');
    } else {
        document.querySelector(`.tabs button[onclick*="${category}"]`).classList.add('active');
    }

    const grid = document.getElementById("productGrid");
    grid.innerHTML = products[category].map(product => `
        <div class="product">
            <img src="${product.image}" alt="${product.name}">
            <h3>${product.name}</h3>
            <button onclick="addToLook('${product.image}', '${category}')">Adicionar ao Look</button>
        </div>
    `).join('');
}

function addToLook(image, category) {
    const lookContainer = document.getElementById("selectedLook");

    const categoryOrder = {
        camisas: "top-section",
        blusas: "top-section",
        calcas: "middle-section",
        jorts: "middle-section",
        tênis: "bottom-section"
    };

    let sectionId = categoryOrder[category];
    let section = document.getElementById(sectionId);

    if (!section) {
        section = document.createElement("div");
        section.id = sectionId;
        lookContainer.appendChild(section);
    }

    const existingItems = section.querySelectorAll("img");
    for (let img of existingItems) {
        if (img.dataset.src === image) return;
    }

    const item = document.createElement("div");
    item.classList.add("product");
    item.innerHTML = `
        <img src="${image}" data-src="${image}" alt="Look Item">
        <button onclick="this.parentElement.remove(); updateLookCount();">Remover</button>
    `;

    section.appendChild(item);
    updateLookCount();
}

function clearLook() {
    document.getElementById("selectedLook").innerHTML = "";
    updateLookCount();
}

function updateLookCount() {
    const count = document.querySelectorAll("#selectedLook .product").length;
    document.getElementById("lookCount").textContent = count;
}

document.addEventListener("DOMContentLoaded", () => {
    showCategory('camisas');
});

function saveLookAsImage() {
    const element = document.getElementById('selectedLook');
    
    html2canvas(element).then(canvas => {
        const link = document.createElement('a');
        link.download = 'MeuOutfit.png';
        link.href = canvas.toDataURL();
        link.click();
    });
}
