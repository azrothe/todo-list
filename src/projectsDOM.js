import { itemsLoad } from "./itemsDOM.js";
import { newProjectFormLoad } from "./newProjectDOM.js";

export let projectsLoad = function(currentObjects) {
    header(currentObjects);
    content(currentObjects);
    
}

function header(currentObjects) {
    let navigation = document.querySelector("nav");
    navigation.replaceChildren();
    let header = document.createElement("h1");
    header.textContent = "Todo"
    navigation.appendChild(header);
    let newProject = document.createElement("button");
    newProject.id = "new-project";
    newProject.textContent = "New Project";
    navigation.appendChild(newProject);

    currentObjects.setCurrentProject(newProject);
    eventListenerNewProject(currentObjects, newProject);
}

function content(currentObjects) {
    let content = document.getElementById("content");
    content.replaceChildren();
    let title = document.createElement("h1");
    title.textContent = "Your Projects";
    content.appendChild(title);
    let projectsDiv = document.createElement("div");
    projectsDiv.classList.add("projects-div");
    content.appendChild(projectsDiv);
    for (let project of currentObjects.getCurrentProjects().getProjects()) {
        let projectDiv = document.createElement("div");
        projectDiv.classList.add("project-div");
        let name = document.createElement("p");
        let description = document.createElement("p");
        name.textContent = `Project Name: ${project.getName()}`;
        description.textContent = `Description: ${project.getDescription()}`;
        projectDiv.appendChild(name);
        projectDiv.appendChild(description);
        projectsDiv.appendChild(projectDiv);

        eventListenerProject(currentObjects, projectDiv, project);
    }
}

function eventListenerProject(currentObjects, projectDiv, project) {
    projectDiv.addEventListener("click", () => {
        currentObjects.setCurrentProject(project);
        itemsLoad(currentObjects);
    });
}

function eventListenerNewProject(currentObjects, newProject) {
    newProject.addEventListener("click", () => {
        newProjectFormLoad(currentObjects);
    });
}