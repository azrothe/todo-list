import "./style.css";
import { Projects } from "./projects.js";
import { Project } from "./project.js";
import { Todo } from "./todo.js";
import { projectsLoad } from "./projectsDOM.js";
import { itemsLoad } from "./itemsDOM.js";

let projectsList = new Projects();

let aProject = new Project("calendar", "A calendar project");

projectsList.addProject(aProject);

let aTodo = new Todo("month", "write the months", "November", "high");
let anotherTodo = new Todo("day", "write the days", "December", "medium");

aProject.addItem(aTodo);
aProject.addItem(anotherTodo);

let todoArray = aProject.getTodoItems();

for (let i = 0; i < todoArray.length; i++) {
    console.log(todoArray[i].getTitle());
    console.log(todoArray[i].getDescription());
    console.log(todoArray[i].getDueDate());
    console.log(todoArray[i].getPriority());
}

// projectsLoad(projectsList);

itemsLoad(aProject);