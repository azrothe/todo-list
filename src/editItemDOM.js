import { itemLoad } from "./itemDOM.js";
import { storeObjects } from "./storeData.js";

function header(currentObjects) {
    let navigation = document.querySelector("nav");
    navigation.replaceChildren();
    let header = document.createElement("h1");
    header.textContent = "Todo"
    navigation.appendChild(header);
    let itemButton = document.createElement("button");
    itemButton.id = "item";
    itemButton.textContent = "Item";
    navigation.appendChild(itemButton);

    eventListenerItem(currentObjects, itemButton);
}

export let editItemFormLoad = function(currentObjects) {
    header(currentObjects);

    let formDiv = document.getElementById("content");
    formDiv.replaceChildren();

    let titleForm = document.createElement("form");

    titleForm.method = "post";
    titleForm.id = "edit-item-title-form";
    titleForm.classList.add("wide-form");

    let titleDiv = document.createElement("div");
    titleDiv.classList.add("edit-item-title");
    let titleLabel = document.createElement("label");
    titleLabel.htmlFor = "title";
    titleLabel.textContent = "Title";
    titleDiv.appendChild(titleLabel);
    let titleInput = document.createElement("input");
    titleInput.type = "text";
    titleInput.id = "title";
    titleInput.name = "title";
    titleDiv.appendChild(titleInput);
    let editTitleButton = document.createElement("button");
    editTitleButton.textContent = "Submit";
    editTitleButton.type = "submit";
    titleDiv.appendChild(editTitleButton);
    titleForm.appendChild(titleDiv);
    formDiv.appendChild(titleForm);
    eventListenerEditTitle(currentObjects, titleForm);

    let descriptionForm = document.createElement("form");

    descriptionForm.method = "post";
    descriptionForm.id = "edit-item-description-form";
    descriptionForm.classList.add("wide-form");

    let descriptionDiv = document.createElement("div");
    descriptionDiv.classList.add("edit-item-description");
    let descriptionLabel = document.createElement("label");
    descriptionLabel.htmlFor = "description";
    descriptionLabel.textContent = "Description";
    descriptionDiv.appendChild(descriptionLabel);
    let descriptionInput = document.createElement("input");
    descriptionInput.type = "text";
    descriptionInput.id = "description";
    descriptionInput.name = "description";
    descriptionDiv.appendChild(descriptionInput);
    let editDescriptionButton = document.createElement("button");
    editDescriptionButton.textContent = "Submit";
    editDescriptionButton.type = "submit";
    descriptionDiv.appendChild(editDescriptionButton);
    descriptionForm.appendChild(descriptionDiv);
    formDiv.appendChild(descriptionForm);
    eventListenerEditDescription(currentObjects, descriptionForm);

    let dueDateForm = document.createElement("form");

    dueDateForm.method = "post";
    dueDateForm.id = "edit-item-due-form";
    dueDateForm.classList.add("wide-form");

    let dueDateDiv = document.createElement("div");
    dueDateDiv.classList.add("edit-item-dueDate");
    let dueDateLabel = document.createElement("label");
    dueDateLabel.htmlFor = "dueDate";
    dueDateLabel.textContent = "Due Date";
    dueDateDiv.appendChild(dueDateLabel);
    let dueDateInput = document.createElement("input");
    dueDateInput.type = "text";
    dueDateInput.id = "dueDate";
    dueDateInput.name = "dueDate";
    dueDateDiv.appendChild(dueDateInput);
    let editDueDateButton = document.createElement("button");
    editDueDateButton.textContent = "Submit";
    editDueDateButton.type = "submit";
    dueDateDiv.appendChild(editDueDateButton);
    dueDateForm.appendChild(dueDateDiv);
    formDiv.appendChild(dueDateForm);
    eventListenerEditDueDate(currentObjects, dueDateForm);

    let priorityForm = document.createElement("form");

    priorityForm.method = "post";
    priorityForm.id = "edit-item-priority-form";
    priorityForm.classList.add("wide-form");

    let priorityDiv = document.createElement("div");
    priorityDiv.classList.add("edit-item-priority");
    let priorityLabel = document.createElement("label");
    priorityLabel.htmlFor = "priority";
    priorityLabel.textContent = "Priority";
    priorityDiv.appendChild(priorityLabel);
    let priorityInput = document.createElement("input");
    priorityInput.type = "text";
    priorityInput.id = "priority";
    priorityInput.name = "priority";
    priorityDiv.appendChild(priorityInput);
    let editPriorityButton = document.createElement("button");
    editPriorityButton.textContent = "Submit";
    editPriorityButton.type = "submit";
    priorityDiv.appendChild(editPriorityButton);
    priorityForm.appendChild(priorityDiv);
    formDiv.appendChild(priorityForm);
    eventListenerEditPriority(currentObjects, priorityForm);
}

function eventListenerItem(currentObjects, button) {
    button.addEventListener("click", () => {
        itemLoad(currentObjects);
    });
}

function eventListenerEditTitle(currentObjects, form) {
    form.addEventListener("submit", (event) => {
        event.preventDefault();
        let data = Object.fromEntries(new FormData(form).entries());
        currentObjects.getCurrentItem().setTitle(data['title']);
        storeObjects(currentObjects);

        itemLoad(currentObjects);
    });
}

function eventListenerEditDescription(currentObjects, form) {
    form.addEventListener("submit", (event) => {
        event.preventDefault();
        let data = Object.fromEntries(new FormData(form).entries());
        currentObjects.getCurrentItem().setDescription(data['description']);
        storeObjects(currentObjects);

        itemLoad(currentObjects);
    });
}

function eventListenerEditDueDate(currentObjects, form) {
    form.addEventListener("submit", (event) => {
        event.preventDefault();
        let data = Object.fromEntries(new FormData(form).entries());
        currentObjects.getCurrentItem().setDueDate(data['dueDate']);
        storeObjects(currentObjects);

        itemLoad(currentObjects);
    });
}

function eventListenerEditPriority(currentObjects, form) {
    form.addEventListener("submit", (event) => {
        event.preventDefault();
        let data = Object.fromEntries(new FormData(form).entries());
        currentObjects.getCurrentItem().setPriority(data['priority']);
        storeObjects(currentObjects);

        itemLoad(currentObjects);
    });
}