function gerarTicket() {

    const nomeRaw = document.getElementById("input-nome").value.trim();

    // Divide o nome em partes
    const partes = nomeRaw.split(" ").filter(p => p !== "");

    // Validação: mínimo 3 partes 
    if (partes.length < 3) {
        alert("Erro! O nome precisa ter pelo menos 3 caracters.");
        return;
    }

    // Mostrar so o primeiro e ultimo nome
    const primeiroNome = partes[0];
    const ultimoNome = partes[partes.length - 1];
    const nomeFormatado = (primeiroNome + " " + ultimoNome).toUpperCase();

    // Mostra urgência escolhida
    const urgencia = document.getElementById("urgencia").value;

    const dataAtual = new Date();
    const dataPrazo = new Date();

    // Define prazo conforme a urgência
    if (urgencia === "alta") {
        dataPrazo.setDate(dataAtual.getDate() + 2);
    } 
    else if (urgencia === "media") {
        dataPrazo.setDate(dataAtual.getDate() + 7);
    } 
    else if (urgencia === "baixa") {
        dataPrazo.setDate(dataAtual.getDate() + 10);
    }

    // Mostra resultados
    document.getElementById("out-nome").innerText = nomeFormatado;
    document.getElementById("out-data").innerText = dataAtual.toLocaleDateString('pt-BR');
    document.getElementById("out-prazo").innerText = dataPrazo.toLocaleDateString('pt-BR');

    document.getElementById("ticket-resultado").style.display = "block";
}