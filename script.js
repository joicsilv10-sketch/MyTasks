function adicionarTarefa() {
    const campo = document.getElementById("tarefa");
    const texto = campo.value.trim();

    if (texto === "") {
        alert("Digite uma tarefa!");
        return;
    }

    const lista = document.getElementById("lista");

    const item = document.createElement("li");
    const nome = document.createElement("span");

    nome.textContent = texto;

    nome.addEventListener("click", function() {
        nome.classList.toggle("concluida");
    });

    const excluir = document.createElement("button");
    excluir.textContent = "Excluir";

    excluir.addEventListener("click", function() {
        item.remove();
    });

    item.appendChild(nome);
    item.appendChild(excluir);

    lista.appendChild(item);

    campo.value = "";
}
