import { itemLoad } from "./itemDOM.js";

function header(item) {
    let navigation = document.querySelector("nav");
    navigation.replaceChildren();
    let itemButton = document.createElement("button");
    itemButton.id = "item";
    itemButton.textContent = "Item";
    navigation.appendChild(itemButton);

    eventListenerItem(item, itemButton);
}

export let editItemFormLoad = function(item) {
    header(item);

    let formDiv = document.getElementById("content");
    formDiv.replaceChildren();

    let titleForm = document.createElement("form");

    titleForm.method = "post";
    titleForm.id = "edit-item-title-form";

    let titleDiv = document.createElement("div");
    titleDiv.classList.add("edit-item-title");
    let titleLabel = document.createElement("label");
    titleLabel.for = "title";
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
    eventListenerEditTitle(item, titleForm);

    let descriptionForm = document.createElement("form");

    descriptionForm.method = "post";
    descriptionForm.id = "edit-item-description-form";

    let descriptionDiv = document.createElement("div");
    descriptionDiv.classList.add("edit-item-description");
    let descriptionLabel = document.createElement("label");
    descriptionLabel.for = "description";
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
    eventListenerEditDescription(item, descriptionForm);

    let dueDateForm = document.createElement("form");

    dueDateForm.method = "post";
    dueDateForm.id = "edit-item-due-form";

    let dueDateDiv = document.createElement("div");
    dueDateDiv.classList.add("edit-item-dueDate");
    let dueDateLabel = document.createElement("label");
    dueDateLabel.for = "dueDate";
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
    eventListenerEditDueDate(item, dueDateForm);

    let priorityForm = document.createElement("form");

    priorityForm.method = "post";
    priorityForm.id = "edit-item-priority-form";

    let priorityDiv = document.createElement("div");
    priorityDiv.classList.add("edit-item-priority");
    let priorityLabel = document.createElement("label");
    priorityLabel.for = "priority";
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
    eventListenerEditPriority(item, priorityForm);
}

function eventListenerItem(item, button) {
    button.addEventListener("click", () => {
        itemLoad(item);
    });
}

function eventListenerEditTitle(item, form) {
    form.addEventListener("submit", (event) => {
        event.preventDefault();
        let data = Object.fromEntries(new FormData(form).entries());
        item.setTitle(data['title']);

        itemLoad(item);
    });
}

function eventListenerEditDescription(item, form) {
    form.addEventListener("submit", (event) => {
        event.preventDefault();
        let data = Object.fromEntries(new FormData(form).entries());
        item.setDescription(data['description']);

        itemLoad(item);
    });
}

function eventListenerEditDueDate(item, form) {
    form.addEventListener("submit", (event) => {
        event.preventDefault();
        let data = Object.fromEntries(new FormData(form).entries());
        item.setDueDate(data['dueDate']);

        itemLoad(item);
    });
}

function eventListenerEditPriority(item, form) {
    form.addEventListener("submit", (event) => {
        event.preventDefault();
        let data = Object.fromEntries(new FormData(form).entries());
        item.setPriority(data['priority']);

        itemLoad(item);
    });
}