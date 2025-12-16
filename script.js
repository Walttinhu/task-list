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

        
        for (let i = 0; i < tasks.length; i++) { 
            let newTask = document.createElement("li") // Cria um novo elemento <li> para representar a nova tarefa
            newTask.textContent = tasks[i] // Adiciona o texto da tarefa dentro do novo <li>
            
            
            let deleteButton = document.createElement("button")
            deleteButton.className = "delete"
            deleteButton.textContent = "Delete"
            deleteButton.onclick = () => deleteTask(i)

            let editButton = document.createElement("button")
            editButton.className = "edit"
            editButton.textContent = "Edit"
            editButton.onclick = () => editTask(i)
            

            newTask.appendChild(deleteButton)
            newTask.appendChild(editButton)

            taskList.appendChild(newTask) // Coloca o novo <li> dentro da lista de tarefas
        }

}

function deleteTask(i) {

    const isConfirmed = confirm("Are you sure you want to delete this task?");

    if (isConfirmed) {
    tasks.splice(i, 1)
    renderTasks()
    const message = document.getElementById("message")
    message.textContent = "Task deleted  Sucessfully"
    }
}


function editTask(i) {
    let editedTask = prompt("Edit your task")
    if (editedTask.trim !== "") {
        tasks[i] = editedTask
        renderTasks()
        const message = document.getElementById("message")
        message.textContent = "Task Edited Sucessfully"
    }
}

function cleanList() {
    const isConfirmed = confirm("Are you sure you want to clean your list?");

    if (isConfirmed) {
    tasks.length = 0
    renderTasks()
    const message = document.getElementById("message")
    message.textContent = "Task List cleaned Sucessfully"
    }    
}