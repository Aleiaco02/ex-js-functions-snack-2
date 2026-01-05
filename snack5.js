function stampaOgniSecondo(messaggio) {
    const intervallo = setInterval(() => {
        console.log(messaggio);
    }, 1000);

    return intervallo;
}

const id = stampaOgniSecondo("Ciao!");
