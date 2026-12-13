document.addEventListener("DOMContentLoaded",()=>{
    const todoList= document.getElementById("todo-list")
    const addTaskButton= document.getElementById("add-task-btn")
    const todoInput = document.getElementById("todo-input")

let tasks=JSON.parse(localStorage.getItem('tasks')) || []
tasks.forEach((task) => {
    renderTasks(task)
});
addTaskButton.addEventListener('click',()=>{
    const inputText=todoInput.value.trim();
    if(inputText==="") return ;
    const newTask={
        id: Date.now(),
        taskText: inputText,
        completed: false 
    }
    tasks.push(newTask)
    saveTasks()
    renderTasks(newTask)
    todoInput.value="" //here we are clearing the input
    console.log(tasks)

})

function renderTasks(task){
    console.log(task)
    const li=document.createElement('li')
    li.setAttribute("data-id", task.id)
    if(task.completed) li.classList.add("completed")
    li.innerHTML=`
    <span>${task.taskText}</span>
    <button>delete</button>
        `
    li.addEventListener('click',(e)=>{
        if(e.target.tagName==='BUTTON') return ;
        task.completed=!task.completed
        li.classList.toggle('completed')
        saveTasks()
    })
    li.querySelector('button').addEventListener('click',(e)=>{
        e.stopPropagation()
        tasks=tasks.filter(t=> t.id!=task.id)
        li.remove()
        saveTasks()
    })
    todoList.appendChild(li)
}

function saveTasks(){
    localStorage.setItem('tasks', JSON.stringify(tasks))
}

})