let ingredientes = {
    farinha: false,
    ovos: false,
    chocolate: false,
    acucar: false
};

function adicionar(nome) {
    ingredientes[nome] = true;
    document.getElementById("status").textContent = 
        "Status: " + nome + " adicionado!";
}

function misturar() {
    if (ingredientes.farinha && ingredientes.ovos && ingredientes.nescau && ingredientes.acucar) {
        document.getElementById("status").textContent = "Status: Massa misturada!";
    } else {
        document.getElementById("status").textContent = "Status: faltam ingredientes!";
    }
}

function assar() {
    if (document.getElementById("status").textContent.includes("misturada")) {
        document.getElementById("status").textContent = "Status: Assando...";

        setTimeout(() => {
            document.getElementById("imagem-massa").classList.add("esconder");
            document.getElementById("imagem-bolo").classList.remove("esconder");
            document.getElementById("status").textContent = "Status: Bolo pronto! 🍰";
        }, 2000);
    } else {
        document.getElementById("status").textContent = "Status: Misture antes de assar!";
    }
}
