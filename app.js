tasks = [] // list for storing tasks
var taskList = document.getElementById("taskList");

function reloadTask(){
    // on page load do this first.
    document.getElementById("taskList").innerHTML = "";
    for(let i = 0;i < tasks.length;i++){
        taskList.innerHTML += `
            <li>
                ${tasks[i]}
                <button onclick="deleteTask(${i})">delete</button>
            </li>
        `;
    }
}


function deleteTask(index){
    tasks.splice(index, 1); // remove task
    reloadTask();           
}

function addTask(e){
    const taskValue = document.getElementById("taskInput").value;
    tasks.push(taskValue); // update stored tasks
    document.getElementById("taskInput").value = ""; 
    reloadTask();
    // window.alert("task added succesufully");
}
