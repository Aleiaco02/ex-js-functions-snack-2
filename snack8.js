function contoAllaRovescia(n) {
    let contatore = n;

    const intervallo = setInterval(() => {
        console.log(contatore);

        if (contatore === 0) {
            console.log("Tempo scaduto!");
            clearInterval(intervallo);
        }

        contatore--;
    }, 1000);
}

contoAllaRovescia(5);