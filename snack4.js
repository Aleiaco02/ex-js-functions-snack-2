function creaTimer(tempo) {
    return function () {
        setTimeout(() => {
            console.log("Tempo scaduto!");
        }, tempo);
    };
}

const timer3Secondi = creaTimer(3000);
timer3Secondi();