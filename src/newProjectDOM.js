import { Project } from "./project.js";
import { projectsLoad } from "./projectsDOM.js";
import { storeObjects } from "./storeData.js";

function header(currentObjects) {
    let navigation = document.querySelector("nav");
    navigation.replaceChildren();
    let header = document.createElement("h1");
    header.textContent = "Todo"
    navigation.appendChild(header);
    let project = document.createElement("button");
    project.id = "projects";
    project.textContent = "Projects";
    navigation.appendChild(project);

    eventListenerProjects(currentObjects, project);
}

export let newProjectFormLoad = function(currentObjects) {
    header(currentObjects);

    let formDiv = document.getElementById("content");
    formDiv.replaceChildren();

    let form = document.createElement("form");
    form.method = "post";
    form.id = "new-project-form";

    let nameDiv = document.createElement("div");
    nameDiv.classList.add("new-project-name");
    let nameLabel = document.createElement("label");
    nameLabel.htmlFor = "name";
    nameLabel.textContent = "Name";
    nameDiv.appendChild(nameLabel);
    let nameInput = document.createElement("input");
    nameInput.type = "text";
    nameInput.id = "name";
    nameInput.name = "name";
    nameDiv.appendChild(nameInput);
    form.appendChild(nameDiv);

    let descriptionDiv = document.createElement("div");
    descriptionDiv.classList.add("new-project-description");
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

    let submissionDiv = document.createElement("div");
    submissionDiv.classList.add("new-project-submission");
    let submissionButton = document.createElement("button");
    submissionButton.textContent = "Add Project";
    submissionButton.type = "submit";
    submissionDiv.appendChild(submissionButton);
    form.appendChild(submissionDiv);

    formDiv.appendChild(form);
    eventListenerAddProject(currentObjects, form);
}

function eventListenerProjects(currentObjects, button) {
    button.addEventListener("click", () => {
        projectsLoad(currentObjects);
    });
}

function eventListenerAddProject(currentObjects, form) {
    form.addEventListener("submit", (event) => {
        event.preventDefault();
        let data = Object.fromEntries(new FormData(form).entries());
        let newProject = new Project(data['name'], data['description']);
        currentObjects.getCurrentProjects().addProject(newProject);
        storeObjects(currentObjects);

        projectsLoad(currentObjects);
    });
}