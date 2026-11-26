function getGridSize() {
    let input = prompt("Input the dimensions of the grid as one integer", 16)
    while (!input || !Number.isInteger(Number(input)) || parseInt(input) < 0 || parseInt(input) > 100) {
        input = prompt("Input the dimensions of the grid as one integer", 16)
    }
    return parseInt(input)
}

const input = getGridSize()

function createGrid(size) {
    const container = document.getElementById("container")
    for (let i = 0; i < size; i++) {
        const row = document.createElement("div")
        row.classList.add("row")
        for (let j = 0; j < size; j++) {
            const cell = document.createElement("div")
            cell.classList.add("cell")
            row.appendChild(cell)
        }
        container.appendChild(row)
    }
}

function randomCellColor() {
    const cells = document.querySelectorAll(".cell")
    const randomColor = () => Math.floor(Math.random() * 256)

    cells.forEach(cell => {
        cell.addEventListener("mouseenter", () => {
            const randomColour = `rgb(${randomColor()}, ${randomColor()}, ${randomColor()})`
            cell.style.setProperty("--bg", randomColour)
        }, {once: true})
    })
}

function resetGrid() {
    const cells = document.querySelectorAll(".cell")
    cells.forEach(cell => {
        cell.style.setProperty("--bg", "white")
    })
}

createGrid(input)
randomCellColor()

let gridb = document.getElementById("gridb")
let clearb = document.getElementById("clearb")

gridb.addEventListener("click", () => {
    const input = getGridSize()
    createGrid(input)
    randomCellColor()
})

clearb.addEventListener("click", () => {
    resetGrid()
})


