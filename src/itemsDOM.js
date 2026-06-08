import { newItemFormLoad } from "./newItemDOM.js";
import { projectsLoad } from "./projectsDOM.js";
import { itemLoad } from "./itemDOM.js";
import { editProjectFormLoad } from "./editProjectDOM.js";
import { storeObjects } from "./storeData.js";

export let itemsLoad = function(currentObjects) {
    header(currentObjects);
    content(currentObjects);
}

function header(currentObjects) {
    let navigation = document.querySelector("nav");
    navigation.replaceChildren();
    let header = document.createElement("h1");
    header.textContent = "Todo"
    navigation.appendChild(header);
    let projects = document.createElement("button");
    projects.id = projects;
    projects.textContent = "Projects";
    navigation.appendChild(projects);
    let newItem = document.createElement("button");
    newItem.id = "new-item";
    newItem.textContent = "New Item";
    navigation.appendChild(newItem);
    let edit = document.createElement("button");
    edit.id = "edit-project";
    edit.textContent = "Edit Project";
    navigation.appendChild(edit);
    let deleteButton = document.createElement("button");
    deleteButton.id = "delete-item";
    deleteButton.textContent = "Delete Project";
    navigation.appendChild(deleteButton);

    eventListenerProjects(currentObjects, projects);
    eventListenerNewItem(currentObjects, newItem);
    eventListenerEditProject(currentObjects, edit);
    eventListenerDelete(currentObjects, deleteButton);
}

let content = function(currentObjects) {
    let content = document.getElementById("content");
    content.replaceChildren();
    let title = document.createElement("h1");
    title.textContent = `Todo list items in ${currentObjects.getCurrentProject().getName()}`;
    content.appendChild(title);
    let itemsDiv = document.createElement("div");
    itemsDiv.classList.add("items-div");
    content.appendChild(itemsDiv);
    for (let item of currentObjects.getCurrentProject().getTodoItems()) {
        let itemDiv = document.createElement("div");
        itemDiv.classList.add("item-div");
        let title = document.createElement("p");
        let dueDate = document.createElement("p");
        title.textContent = `Title: ${item.getTitle()}`;
        dueDate.textContent = `Due Date: ${item.getDueDate()}`;
        itemDiv.appendChild(title);
        itemDiv.appendChild(dueDate);
        itemsDiv.appendChild(itemDiv);

        eventListenerItem(currentObjects, itemDiv, item);
    }
}

function eventListenerItem(currentObjects, itemDiv, item) {
    itemDiv.addEventListener("click", () => {
        currentObjects.setCurrentItem(item);
        itemLoad(currentObjects);
    });
}

function eventListenerProjects(currentObjects, button) {
    button.addEventListener("click", () => {
        projectsLoad(currentObjects);
    });
}

function eventListenerNewItem(currentObjects, newItem) {
    newItem.addEventListener("click", () => {
        newItemFormLoad(currentObjects);
    });
}

function eventListenerEditProject(currentObjects, button) {
    button.addEventListener("click", () => {
        editProjectFormLoad(currentObjects);
    });
}

function eventListenerDelete(currentObjects, button) {
    button.addEventListener("click", () => {
        let projects = currentObjects.getCurrentProjects();
        projects.deleteProject(currentObjects.getCurrentProject());
        storeObjects(currentObjects);

        projectsLoad(currentObjects);
    });
}