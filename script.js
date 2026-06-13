const cells = document.querySelectorAll('.cell');

let winPatterns = [
    [0, 1, 2],
    [3, 4, 5],
    [6, 7, 8],

    [0, 3, 6],
    [1, 4, 7],
    [2, 5, 8],

    [0, 4, 8],
    [2, 4, 6]
]

let currentPlayer = 'x'

cells.forEach((cell) => {
    cell.addEventListener('click', () => {
        if (cell.textContent !== '') {
            return
        }

        cell.textContent = currentPlayer
        checkWinner()

        currentPlayer = currentPlayer === 'x' ?
            'o' : 'x'
    })
})

const checkWinner = () => {
    for (let patterns of winPatterns) {
        let a = cells[patterns[0]].textContent
        let b = cells[patterns[1]].textContent
        let c = cells[patterns[2]].textContent
        if (a !== '' && a === b && b === c) {
            alert(a+'win')
        }
    }
}