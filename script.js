const modal = document.querySelector("#modal");
const btnCancelar = document.querySelector("#cancelar");
const btnConfirmar = document.querySelector("#confirmar");

let tarefaParaExcluir = null;

const mensagem = document.querySelector("#mensagem");

// ================= LOGIN =================
const loginForm = document.querySelector("#loginForm");

loginForm.addEventListener("submit", async (event) => {
    event.preventDefault();

    const usuario = document.querySelector("#usuario").value;
    const senha = document.querySelector("#senha").value;

    const resposta = await fetch("http://127.0.0.1:5000/login", {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify({ usuario, senha })
    });

    const dados = await resposta.json();

    if (dados.status === "ok") {
        mensagem.textContent = "Login correto";
        mensagem.style.color = "green";
    } else {
        mensagem.textContent = "Erro no login";
        mensagem.style.color = "red";
    }
});


// ================= TAREFAS =================
const taskForm = document.querySelector("#taskForm");

taskForm.addEventListener("submit", async (event) => {
    event.preventDefault();

    const task = document.querySelector("#task").value;
    console.log("Tarefa:", task);
    if (task.trim() === "") {
    mensagem.textContent = "Digite uma tarefa!";
    mensagem.style.color = "red";
    return;
}

    const resposta = await fetch("http://127.0.0.1:5000/tasks", {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify({ task: task })
    });

    const dados = await resposta.json();

    if (dados.status === "ok") {
        mensagem.textContent = "Tarefa adicionada!";
        mensagem.style.color = "green";

        carregarTarefas(); // atualiza lista
        document.querySelector("#task").value = "";
    }
});


// ================= CARREGAR LISTA =================
async function carregarTarefas() {
    const resposta = await fetch("http://127.0.0.1:5000/tasks");
    const dados = await resposta.json();

    const lista = document.querySelector("#lista");
    lista.innerHTML = "";

    dados.forEach((tarefa, index) => {
        const li = document.createElement("li");

        const checkbox = document.createElement("input");
        checkbox.type = "checkbox";

        const span = document.createElement("span");
        span.textContent = tarefa.texto || tarefa;

        const btn = document.createElement("button");
        btn.textContent = "Excluir";

        btn.addEventListener("click", () => {
            modal.classList.remove("hidden");
            tarefaParaExcluir = index;
        });

        // 👇 ESSA PARTE TEM QUE ESTAR AQUI DENTRO
        li.appendChild(checkbox);
        li.appendChild(span);
        li.appendChild(btn);

        lista.appendChild(li);

    }); 
} // 👈 fecha aqui

// ================= AÇÃO DOS BOTÕES DO MODAL =================
btnCancelar.addEventListener("click", () => {
    modal.classList.add("hidden");
    tarefaParaExcluir = null;
});
btnConfirmar.addEventListener("click", async () => {
    if (tarefaParaExcluir === null) return;
    const index = tarefaParaExcluir;
    const lista = document.querySelector("#lista");
    const item = lista.children[index];

    // animação
    item.style.opacity = "0";
    item.style.transform = "translateX(50px)";
    item.style.transition = "0.3s";

    setTimeout(async () => {
        const resposta = await fetch(`http://127.0.0.1:5000/tasks/${index}`, {
            method: "DELETE"
        });
        const dados = await resposta.json();
        console.log("DELETE:", dados);
        if (dados.status === "ok") {
            carregarTarefas();
        }

        modal.classList.add("hidden");
        tarefaParaExcluir = null;

        }, 300);
});
    modal.addEventListener("click", (e) => {
        if (e.target === modal) {
            modal.classList.add("hidden");
            tarefaParaExcluir = null;
    }
});

// ================= INICIALIZA =================
    carregarTarefas();