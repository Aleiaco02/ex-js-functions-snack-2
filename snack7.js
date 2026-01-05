function eseguiEferma(messaggio, tempoAvvio, tempoStop) {
    const intervallo = setInterval(() => {
        console.log(messaggio);
    }, tempoAvvio);

    setTimeout(() => {
        clearInterval(intervallo);
        console.log("Timer fermato");
    }, tempoStop);
}

eseguiEferma("Sto stampando...", 1000, 5000);