const container = document.createElement("div");
const containerBtn = document.createElement("div");
const btn = document.createElement("button");
const body = document.querySelector("body");

containerBtn.appendChild(btn);
btn.textContent = "new grid";
containerBtn.classList.add("btn");
body.appendChild(containerBtn);

btn.addEventListener("click", promptFunk);

let rowContainer = 16;

function grid (row) {
    for (let i = 0; i < row; i++) {
        const rows = body.appendChild(container.cloneNode());
        rows.classList.add("container")

        for (let i = 0; i < row; i++) {
            const item = rows.appendChild(container.cloneNode());
            item.classList.add("item");
        }
        
        const items = document.querySelectorAll(".item");

        items.forEach(item => {
            item.addEventListener("mouseenter", () => item.classList.add("item-colored"));
        }); 
    }
} 

grid(rowContainer);

function remove () {
    const contTwo = document.querySelectorAll(".container");

    contTwo.forEach(item => {
        item.remove();
    }); 
}

function promptFunk () {
    rowContainer = prompt("hvad skal griddet være?");

    remove();
    
    if (rowContainer > 0 && rowContainer < 100) {
        grid(rowContainer);
    }
}


