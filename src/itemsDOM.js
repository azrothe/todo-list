import { newItemFormLoad } from "./newItemDOM.js";
import { projectsLoad } from "./projectsDOM.js";
import { itemLoad } from "./itemDOM.js";
import { editProjectFormLoad } from "./editProjectDOM.js";

export let itemsLoad = function(project) {
    header(project);
    content(project);
}

function header(project) {
    let navigation = document.querySelector("nav");
    navigation.replaceChildren();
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

    eventListenerProjects(project, projects);
    eventListenerNewItem(project, newItem);
    eventListenerEditProject(project, edit);
    eventListenerDelete(project, deleteButton);
}

let content = function(project) {
    let itemsDiv = document.getElementById("content");
    itemsDiv.replaceChildren();
    let title = document.createElement("h1");
    title.textContent = `Todo list items in ${project.getName()}`;
    itemsDiv.appendChild(title);
    for (let item of project.getTodoItems()) {
        let itemDiv = document.createElement("div");
        itemDiv.classList.add("item-div");
        let title = document.createElement("p");
        let dueDate = document.createElement("p");
        title.textContent = `Title: ${item.getTitle()}`;
        dueDate.textContent = `Due Date: ${item.getDueDate()}`;
        itemDiv.appendChild(title);
        itemDiv.appendChild(dueDate);
        itemsDiv.appendChild(itemDiv);

        eventListenerItem(item, itemDiv);
    }
}

function eventListenerItem(item, itemDiv) {
    itemDiv.addEventListener("click", () => {
        itemLoad(item);
    });
}

function eventListenerProjects(project, button) {
    button.addEventListener("click", () => {
        projectsLoad(project.getProjects());
    });
}

function eventListenerNewItem(project, newItem) {
    newItem.addEventListener("click", () => {
        newItemFormLoad(project);
    });
}

function eventListenerEditProject(project, button) {
    button.addEventListener("click", () => {
        editProjectFormLoad(project);
    });
}

function eventListenerDelete(project, button) {
    button.addEventListener("click", () => {
        let projects = project.getProjects();
        projects.deleteProject(project);
        projectsLoad(projects);
    });
}