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