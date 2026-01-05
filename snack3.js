function eseguiOperazione(a, b, operatore) {
    return operatore(a, b);
}

const somma = (x, y) => x + y;
const moltiplica = (x, y) => x * y;

console.log(eseguiOperazione(3, 1, somma));
console.log(eseguiOperazione(3, 2, moltiplica));