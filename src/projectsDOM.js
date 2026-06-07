export let projectsLoad = function(projects) {
    let projectsDiv = document.getElementById("content");
    projectsDiv.replaceChildren();
    let title = document.createElement("h1");
    title.textContent = "Your Projects";
    for (let project of projects.getProjects()) {
        let projectDiv = document.createElement("div");
        let name = document.createElement("p");
        let description = document.createElement("p");
        name.textContent = project.getName();
        description.textContent = project.getDescription();
        projectDiv.appendChild(name);
        projectDiv.appendChild(description);
        projectsDiv.appendChild(projectDiv);
    }
}