function creaContatoreAutomatico(intervallo) {
    let contatore = 0;

    return function () {
        return setInterval(() => {
            contatore++;
            console.log(contatore);
        }, intervallo);
    };
}

const avviaContatore = creaContatoreAutomatico(1000);
const id = avviaContatore();