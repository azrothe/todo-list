import { Todo } from "./todo.js";
import { itemsLoad } from "./itemsDOM.js";
import { storeObjects } from "./storeData.js";

function header(currentObjects) {
    let navigation = document.querySelector("nav");
    navigation.replaceChildren();
    let header = document.createElement("h1");
    header.textContent = "Todo"
    navigation.appendChild(header);
    let item = document.createElement("button");
    item.id = "items";
    item.textContent = "Items";
    navigation.appendChild(item);

    eventListenerItems(currentObjects, item);
}

export let newItemFormLoad = function(currentObjects) {
    header(currentObjects);

    let formDiv = document.getElementById("content");
    formDiv.replaceChildren();

    let form = document.createElement("form");

    form.method = "post";
    form.id = "new-item-form";

    let titleDiv = document.createElement("div");
    titleDiv.classList.add("new-item-title");
    let titleLabel = document.createElement("label");
    titleLabel.htmlFor = "title";
    titleLabel.textContent = "Title";
    titleDiv.appendChild(titleLabel);
    let titleInput = document.createElement("input");
    titleInput.type = "text";
    titleInput.id = "title";
    titleInput.name = "title";
    titleDiv.appendChild(titleInput);
    form.appendChild(titleDiv);

    let descriptionDiv = document.createElement("div");
    descriptionDiv.classList.add("new-item-description");
    let descriptionLabel = document.createElement("label");
    descriptionLabel.htmlFor = "description";
    descriptionLabel.textContent = "Description";
    descriptionDiv.appendChild(descriptionLabel);
    let descriptionInput = document.createElement("input");
    descriptionInput.type = "text";
    descriptionInput.id = "description";
    descriptionInput.name = "description";
    descriptionDiv.appendChild(descriptionInput);
    form.appendChild(descriptionDiv);

    let dueDateDiv = document.createElement("div");
    dueDateDiv.classList.add("new-item-dueDate");
    let dueDateLabel = document.createElement("label");
    dueDateLabel.htmlFor = "dueDate";
    dueDateLabel.textContent = "Due Date";
    dueDateDiv.appendChild(dueDateLabel);
    let dueDateInput = document.createElement("input");
    dueDateInput.type = "text";
    dueDateInput.id = "dueDate";
    dueDateInput.name = "dueDate";
    dueDateDiv.appendChild(dueDateInput);
    form.appendChild(dueDateDiv);

    let priorityDiv = document.createElement("div");
    priorityDiv.classList.add("new-item-priority");
    let priorityLabel = document.createElement("label");
    priorityLabel.htmlFor = "priority";
    priorityLabel.textContent = "Priority";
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
    eventListenerAddItem(currentObjects, form);
}

function eventListenerItems(currentObjects, button) {
    button.addEventListener("click", () => {
        itemsLoad(currentObjects);
    });
}

function eventListenerAddItem(currentObjects, form) {
    form.addEventListener("submit", (event) => {
        event.preventDefault();
        let data = Object.fromEntries(new FormData(form).entries());
        let newItem = new Todo(data['title'], data['description'], data['dueDate'], data['priority']);
        currentObjects.getCurrentProject().addItem(newItem);
        storeObjects(currentObjects);

        itemsLoad(currentObjects);
    });
}