// Data de início do namoro
const dataInicio = new Date("2024-11-03T00:00:00");

function atualizarContador() {

    const agora = new Date();

    let diferenca = agora - dataInicio;

    const segundos = Math.floor(diferenca / 1000) % 60;
    const minutos = Math.floor(diferenca / (1000 * 60)) % 60;
    const horas = Math.floor(diferenca / (1000 * 60 * 60)) % 24;
    const dias = Math.floor(diferenca / (1000 * 60 * 60 * 24));

    const contador = document.getElementById("contador");

    contador.innerHTML = `
        ❤️ Juntos há <br>
        <strong>${dias}</strong> dias,
        <strong>${horas}</strong> horas,
        <strong>${minutos}</strong> minutos e
        <strong>${segundos}</strong> segundos
    `;
}

atualizarContador();

setInterval(atualizarContador, 1000);