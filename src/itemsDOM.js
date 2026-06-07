import { newItemFormLoad } from "./newItemDOM.js";
import { projectsLoad } from "./projectsDOM.js";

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

    eventListenerProjects(project, projects);
    eventListenerNewItem(project, newItem);
}

let content = function(project) {
    let itemsDiv = document.getElementById("content");
    itemsDiv.replaceChildren();
    let title = document.createElement("h1");
    title.textContent = `Todo list items in ${project.getName()}`;
    for (let item of project.getTodoItems()) {
        let itemDiv = document.createElement("div");
        itemDiv.classList.add("item-div");
        let title = document.createElement("p");
        let description = document.createElement("p");
        let dueDate = document.createElement("p");
        let priority = document.createElement("p");
        let isComplete = document.createElement("p");
        title.textContent = item.getTitle();
        description.textContent = item.getDescription();
        dueDate.textContent = item.getDueDate();
        priority.textContent = item.getPriority();
        isComplete.textContent = item.getIsComplete();
        itemDiv.appendChild(title);
        itemDiv.appendChild(description);
        itemDiv.appendChild(dueDate);
        itemDiv.appendChild(priority);
        itemDiv.appendChild(isComplete);
        itemsDiv.appendChild(itemDiv);
    }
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