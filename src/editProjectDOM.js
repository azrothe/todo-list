import { itemsLoad } from "./itemsDOM.js";
import { storeObjects } from "./storeData.js";

function header(currentObjects) {
    let navigation = document.querySelector("nav");
    navigation.replaceChildren();
    let header = document.createElement("h1");
    header.textContent = "Todo"
    navigation.appendChild(header);
    let itemsButton = document.createElement("button");
    itemsButton.id = "items";
    itemsButton.textContent = "Project";
    navigation.appendChild(itemsButton);

    eventListenerProject(currentObjects, itemsButton);
}

export let editProjectFormLoad = function(currentObjects) {
    header(currentObjects);

    let formDiv = document.getElementById("content");
    formDiv.replaceChildren();

    let nameForm = document.createElement("form");

    nameForm.method = "post";
    nameForm.id = "edit-item-name-form";
    nameForm.classList.add("wide-form");

    let nameDiv = document.createElement("div");
    nameDiv.classList.add("edit-item-name");
    let nameLabel = document.createElement("label");
    nameLabel.htmlFor = "name";
    nameLabel.textContent = "Name";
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
    eventListenerEditName(currentObjects, nameForm);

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
}

function eventListenerProject(currentObjects, button) {
    button.addEventListener("click", () => {
        itemsLoad(currentObjects);
    });
}

function eventListenerEditName(currentObjects, form) {
    form.addEventListener("submit", (event) => {
        event.preventDefault();
        let data = Object.fromEntries(new FormData(form).entries());
        currentObjects.getCurrentProject().setName(data['name']);
        storeObjects(currentObjects);

        itemsLoad(currentObjects);
    });
}

function eventListenerEditDescription(currentObjects, form) {
    form.addEventListener("submit", (event) => {
        event.preventDefault();
        let data = Object.fromEntries(new FormData(form).entries());
        currentObjects.getCurrentProject().setDescription(data['description']);
        storeObjects(currentObjects);

        itemsLoad(currentObjects);
    });
}