import "./style.css";
import { Projects } from "./projects.js";
import { Project } from "./project.js";
import { CurrentObjects } from "./currentObjects.js";
import { projectsLoad } from "./projectsDOM.js";
import { retrieveObjects } from "./storeData.js";

let projectsList = new Projects();

let currentObjects = new CurrentObjects(projectsList);

if (!localStorage.getItem("todoStorage")) {
    let aProject = new Project("Default", "A default project");
    projectsList.addProject(aProject);
    currentObjects.setCurrentProject(aProject);
}
else {
    retrieveObjects(currentObjects);
}

projectsLoad(currentObjects);