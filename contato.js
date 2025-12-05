document.getElementById("form-contato").addEventListener("submit", function(e) {
    e.preventDefault();

    const nome = document.getElementById("nome").value;
    const email = document.getElementById("email").value;
    const mensagem = document.getElementById("mensagem").value;

    const numero = "19993108788";

    const texto =
        `Olá!%0A` +
        `*Nome:* ${nome}%0A` +
        `*Email:* ${email}%0A` +
        `*Mensagem:* ${mensagem}%0A`;

    const url = `https://wa.me/${numero}?text=${texto}`;

    window.open(url, "_blank");
});
