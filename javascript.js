const container = document.createElement("div");
const body = document.querySelector("body");

body.appendChild(container);

let rowContainer = 16;
let colContainer = 15;

// makes row containers
for (let i = 0; i < rowContainer; i++) {
    const cont = container.cloneNode();
    cont.classList.add("item");
    container.appendChild(cont);
}

container.classList.add("container")

// makes row containers
for (let i = 0; i < colContainer; i++) {
    const cont = container.cloneNode(true);
    body.appendChild(cont);
}

const items = document.querySelectorAll(".item");

items.forEach(item => {
    item.addEventListener("mouseenter", () => item.classList.add("item-colored"));
});



