let tasks = []

function addTask () {
    
    
    // Obtém o elemento do input onde o usuário digita a tarefa
    const inputTask = document.getElementById("inputTask")
    let task = inputTask.value.trim() // Captura o texto digitado pelo usuário no input

    const message = document.getElementById("message")
    
    if (task == "") {
        // show a error message
        let messageError = "Type a task to add in your list";
        message.textContent = messageError;
    } else {

        let messageSuccess = "Task added Sucessfully!";
        message.textContent = messageSuccess; // Exibe a mensagem  dentro do id "message"

        tasks.push(task)
        renderTasks()
        
    }
    
    inputTask.value = "" // Limpa o campo de texto após adicionar a tarefa
}

function renderTasks() {
        // Seleciona a lista (ul) onde as tarefas serão adicionadas
        const taskList = document.getElementById("taskList") 
        taskList.innerHTML = ""

        let i = 0
        for (i; i < tasks.length; i++) { 
            let newTask = document.createElement("li") // Cria um novo elemento <li> para representar a nova tarefa
            newTask.textContent = tasks[i] // Adiciona o texto da tarefa dentro do novo <li>
            taskList.appendChild(newTask) // Coloca o novo <li> dentro da lista de tarefas

        }

}