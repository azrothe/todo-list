import { itemsLoad } from "./itemsDOM.js";
import { newProjectFormLoad } from "./newProjectDOM.js";

export let projectsLoad = function(projects) {
    header(projects);
    content(projects);
    
}

function header(projects) {
    let navigation = document.querySelector("nav");
    navigation.replaceChildren();
    let newProject = document.createElement("button");
    newProject.id = "new-project";
    newProject.textContent = "New Project";
    navigation.appendChild(newProject);

    eventListenerNewProject(projects, newProject);
}

function content(projects) {
    let projectsDiv = document.getElementById("content");
    projectsDiv.replaceChildren();
    let title = document.createElement("h1");
    title.textContent = "Your Projects";
    projectsDiv.appendChild(title);
    for (let project of projects.getProjects()) {
        let projectDiv = document.createElement("div");
        projectDiv.classList.add("project-div");
        let name = document.createElement("p");
        let description = document.createElement("p");
        name.textContent = `Project Name: ${project.getName()}`;
        description.textContent = `Description: ${project.getDescription()}`;
        projectDiv.appendChild(name);
        projectDiv.appendChild(description);
        projectsDiv.appendChild(projectDiv);

        eventListenerProject(project, projectDiv);
    }
}

function eventListenerProject(project, projectDiv) {
    projectDiv.addEventListener("click", () => {
        itemsLoad(project);
    });
}

function eventListenerNewProject(projects, newProject) {
    newProject.addEventListener("click", () => {
        newProjectFormLoad(projects);
    });
}