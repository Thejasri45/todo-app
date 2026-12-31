/* Follow the instructions found in the description to complete the JavaScript functionality.*/

let todoList = [{
        text: "Learn HTML",
        unique_no: 1
    },
    {
        text: "Learn CSS",
        unique_no: 2
    },
    {
        text: "Learn JavaScript",
        unique_no: 3
    }
];

function taskCount() {
    return todoList.length;
}

function todolistdeco(labelId) {

    let labelElement = document.getElementById(labelId);
    labelElement.classList.toggle("checked");
}

function taskdelete(todoId) {

    let todoItemsContainer = document.getElementById("todoItemsContainer");
    let todoElement = document.getElementById(todoId);
    todoItemsContainer.removeChild(todoElement);

}

function createandlistappend(item) {

    let todoContainer = document.getElementById("todoItemsContainer");
    let checkBoxId = "checkBox" + item.unique_no;
    let labelId = "labelId" + item.unique_no;
    let todoId = "todoId" + item.unique_no;

    let taskContainer = document.createElement("li");
    taskContainer.classList.add("d-flex", "flex-row", "todo-items-container");
    taskContainer.id = todoId;
    todoContainer.appendChild(taskContainer);

    let checkBox = document.createElement("input");
    checkBox.type = "checkbox";
    checkBox.id = checkBoxId;
    checkBox.classList.add("checkbox-input");
    taskContainer.appendChild(checkBox);


    let label = document.createElement("label");
    label.setAttribute("for", checkBoxId);
    label.textContent = item.text;
    label.id = labelId;
    label.classList.add("checkbox-label", "label-container");
    taskContainer.appendChild(label);

    let iconContainer = document.createElement("div");
    iconContainer.classList.add("delete-icon-container");
    label.appendChild(iconContainer);

    let icon = document.createElement("i");
    icon.classList.add("fas", "fa-trash", "delete-icon");
    icon.onclick = function() {
        taskdelete(todoId);
    };

    iconContainer.appendChild(icon);
    console.log(icon);

    checkBox.onclick = function() {
        todolistdeco(labelId);
    };
}


for (let items of todoList) {
    createandlistappend(items);
}

function appendTask() {
    let userInput = document.getElementById("todoUserInput");
    let inputValue = userInput.value;

    if (inputValue === "") {
        alert("Enter valid text");
        return;
    }

    let count = taskCount();

    let newTodo = {
        text: inputValue,
        unique_no: count + 1
    };
    createandlistappend(newTodo);
    userInput.value = "";
}


let addButton = document.getElementById("addButton");
addButton.onclick = function() {
    appendTask();
};