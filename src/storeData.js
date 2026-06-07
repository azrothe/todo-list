import { Project } from "./project.js";
import { Todo } from "./todo.js";

export let storeObjects = function(currentObjects) {
    localStorage.setItem("todoStorage", JSON.stringify(currentObjects.getCurrentProjects()));
}

export let retrieveObjects = function(currentObjects) {
    let storedObjects = JSON.parse(localStorage.getItem("todoStorage"));
    let projects = storedObjects['projects']
    for (let project of projects) {
        let projectName = project['name'];
        let projectDescription = project['description'];
        let items = project['todoItems'];
        let projectObject = new Project(projectName, projectDescription);
        currentObjects.getCurrentProjects().addProject(projectObject);
        for (let item of items) {
            let itemTitle = item['title'];
            let itemDescription = item['description'];
            let itemDueDate = item['dueDate'];
            let itemPriority = item['priority'];
            let itemIsComplete = item['isComplete'];
            let itemObject = new Todo(itemTitle, itemDescription, itemDueDate, itemPriority);
            itemObject.setIsComplete(itemIsComplete);
            projectObject.addItem(itemObject);
        }
    }
    return storedObjects;
}