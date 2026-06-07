import { itemsLoad } from "./itemsDOM.js";

function header(project) {
    let navigation = document.querySelector("nav");
    navigation.replaceChildren();
    let itemsButton = document.createElement("button");
    itemsButton.id = "items";
    itemsButton.textContent = "Project";
    navigation.appendChild(itemsButton);

    eventListenerProject(project, itemsButton);
}

export let editProjectFormLoad = function(project) {
    header(project);

    let formDiv = document.getElementById("content");
    formDiv.replaceChildren();

    let nameForm = document.createElement("form");

    nameForm.method = "post";
    nameForm.id = "edit-item-name-form";

    let nameDiv = document.createElement("div");
    nameDiv.classList.add("edit-item-name");
    let nameLabel = document.createElement("label");
    nameLabel.for = "name";
    nameDiv.appendChild(nameLabel);
    let nameInput = document.createElement("input");
    nameInput.type = "text";
    nameInput.id = "name";
    nameInput.name = "name";
    nameDiv.appendChild(nameInput);
    let editNameButton = document.createElement("button");
    editNameButton.textContent = "Submit";
    editNameButton.type = "submit";
    nameDiv.appendChild(editNameButton);
    nameForm.appendChild(nameDiv);
    formDiv.appendChild(nameForm);
    eventListenerEditName(project, nameForm);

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
    eventListenerEditDescription(project, descriptionForm);
}

function eventListenerProject(project, button) {
    button.addEventListener("click", () => {
        itemsLoad(project);
    });
}

function eventListenerEditName(project, form) {
    form.addEventListener("submit", (event) => {
        event.preventDefault();
        let data = Object.fromEntries(new FormData(form).entries());
        project.setName(data['name']);

        itemsLoad(project);
    });
}

function eventListenerEditDescription(project, form) {
    form.addEventListener("submit", (event) => {
        event.preventDefault();
        let data = Object.fromEntries(new FormData(form).entries());
        project.setDescription(data['description']);

        itemsLoad(project);
    });
}