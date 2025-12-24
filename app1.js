// using local storage to store tasks


function reloadTask(){
    // on page load do this first.
    var tasks = JSON.parse(localStorage.getItem("tasks")) || [];
    document.getElementById("taskList").innerHTML = "";
    for(let i = 0;i < tasks.length;i++){
        taskList.innerHTML += `
            <li style="color: ${tasks[i][1] === 'completed' ? 'green' : (tasks[i][1] === 'important' ? 'orange' : 'black')}">
                ${tasks[i][0]}
                <button onclick="deleteTask(${i})">delete</button>
                <button onclick="completeTask(${i})">complete</button>
                <button onclick="importantTask(${i})">important</button>
            </li>
        `;
    }
}

function importantTask(index){
    var tasks = JSON.parse(localStorage.getItem("tasks")) || [];
    tasks[index][1] = "important";
    localStorage.setItem("tasks",JSON.stringify(tasks));
    reloadTask();
}   


function completeTask(index){
    var tasks = JSON.parse(localStorage.getItem("tasks")) || [];
    if(tasks[index][1] === "completed"){
        tasks[index][1] = "notcompleted"; // change status to completed
    }
    else tasks[index][1] = "completed"; // change status to completed
    // mark task as completed
    localStorage.setItem("tasks", JSON.stringify(tasks));
    reloadTask();
}

function deleteTask(index){
    var tasks = JSON.parse(localStorage.getItem("tasks")) || [];
    tasks.splice(index, 1); // remove task
    localStorage.setItem("tasks", JSON.stringify(tasks));
    reloadTask();           
}

function addTask(e){
    var taskValue = document.getElementById("taskInput").value;

    var tasks = JSON.parse(localStorage.getItem("tasks")) || [];
    /*
    types of tasks
    1. compeleted (green)
    2. notcompleted(default) (black)
    3. important (yellow)
    */
    tasks.push([taskValue,"notcompleted"]); // update stored tasks
    localStorage.setItem("tasks", JSON.stringify(tasks));
    
    document.getElementById("taskInput").value = ""; 
    reloadTask();
    // window.alert("task added succesufully");
}

reloadTask(); // initial call to load tasks on page load    