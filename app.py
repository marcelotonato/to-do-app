import json
def carregar_tasks():
    try:
        with open("tasks.json", "r") as f:
            return json.load(f)
    except:
        return []

def salvar_tasks(tasks):
    with open("tasks.json", "w") as f:
        json.dump(tasks, f)

from flask import Flask, request, jsonify
from flask_cors import CORS

app = Flask(__name__)
CORS(app)

tasks = []  #tasks = lista de memoria.

@app.route("/tasks", methods=["GET"]) #GET = pega as tarefas.
def get_tasks():
    tasks = carregar_tasks()
    return jsonify(tasks)

@app.route("/tasks", methods=["POST"]) #POST = adiciona tarefas.
def add_tasks():
    tasks = carregar_tasks()
    data = request.json
    task = data.get("task")
    nova_task = {
    "texto": task,
    "feito": False
}
    tasks.append(task)
    salvar_tasks(tasks)
    return jsonify({"status": "ok"})

@app.route("/tasks/<int:index>", methods=["DELETE"]) #/tasks/0  → deleta primeira tarefa /tasks/1  → deleta segunda
def delete_task(index):
    tasks = carregar_tasks()
    if 0 <= index < len(tasks):
        tasks.pop(index)
        salvar_tasks(tasks)
        return jsonify({"status": "ok"})
    
    return jsonify({"status": "erro"})

@app.route("/tasks/<int:index>", methods=["PUT"])
def atualizar_task(index):
    tasks = carregar_tasks()

    if 0 <= index < len(tasks):
        tasks[index]["feito"] = not tasks[index]["feito"]
        salvar_tasks(tasks)
        return jsonify({"status": "ok"})

    return jsonify({"status": "erro"})

@app.route("/login", methods=["POST"])
def login():
    data = request.json
    usuario = data.get("usuario")
    senha = data.get("senha")
    
    if usuario == "admin" and senha == "123":
        return jsonify({"status": "ok"})
    return jsonify({"status": "erro"})
app.run(debug=True)