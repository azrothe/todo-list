import { Todo } from "./todo.js";
import { itemsLoad } from "./itemsDOM.js";

function header(project) {
    let navigation = document.querySelector("nav");
    navigation.replaceChildren();
    let item = document.createElement("button");
    item.id = "items";
    item.textContent = "Items";
    navigation.appendChild(item);

    eventListenerItems(project, item);
}

export let newItemFormLoad = function(project) {
    header(project);

    let formDiv = document.getElementById("content");
    formDiv.replaceChildren();

    let form = document.createElement("form");

    form.method = "post";
    form.id = "new-item-form";

    let titleDiv = document.createElement("div");
    titleDiv.classList.add("new-project-title");
    let titleLabel = document.createElement("label");
    titleLabel.for = "title";
    titleDiv.appendChild(titleLabel);
    let titleInput = document.createElement("input");
    titleInput.type = "text";
    titleInput.id = "title";
    titleInput.name = "title";
    titleDiv.appendChild(titleInput);
    form.appendChild(titleDiv);

    let descriptionDiv = document.createElement("div");
    descriptionDiv.classList.add("new-project-description");
    let descriptionLabel = document.createElement("label");
    descriptionLabel.for = "description";
    descriptionDiv.appendChild(descriptionLabel);
    let descriptionInput = document.createElement("input");
    descriptionInput.type = "text";
    descriptionInput.id = "description";
    descriptionInput.name = "description";
    descriptionDiv.appendChild(descriptionInput);
    form.appendChild(descriptionDiv);

    let dueDateDiv = document.createElement("div");
    dueDateDiv.classList.add("new-project-dueDate");
    let dueDateLabel = document.createElement("label");
    dueDateLabel.for = "dueDate";
    dueDateDiv.appendChild(dueDateLabel);
    let dueDateInput = document.createElement("input");
    dueDateInput.type = "text";
    dueDateInput.id = "dueDate";
    dueDateInput.name = "dueDate";
    dueDateDiv.appendChild(dueDateInput);
    form.appendChild(dueDateDiv);

    let priorityDiv = document.createElement("div");
    priorityDiv.classList.add("new-project-priority");
    let priorityLabel = document.createElement("label");
    priorityLabel.for = "priority";
    priorityDiv.appendChild(priorityLabel);
    let priorityInput = document.createElement("input");
    priorityInput.type = "text";
    priorityInput.id = "priority";
    priorityInput.name = "priority";
    priorityDiv.appendChild(priorityInput);
    form.appendChild(priorityDiv);

    let submissionDiv = document.createElement("div");
    submissionDiv.classList.add("new-item-submission");
    let submissionButton = document.createElement("button");
    submissionButton.textContent = "Add Item";
    submissionButton.type = "submit";
    submissionDiv.appendChild(submissionButton);
    form.appendChild(submissionDiv);

    formDiv.appendChild(form);
    eventListenerAddItem(project, form);
}

function eventListenerItems(project, button) {
    button.addEventListener("click", () => {
        itemsLoad(project);
    });
}

function eventListenerAddItem(project, form) {
    form.addEventListener("submit", (event) => {
        event.preventDefault();
        let data = Object.fromEntries(new FormData(form).entries());
        let newItem = new Todo(data['title'], data['description'], data['dueDate'], data['priority'], false, project);
        project.addItem(newItem);

        itemsLoad(project);
    });
}