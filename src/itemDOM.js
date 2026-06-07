import { itemsLoad } from "./itemsDOM.js";
import { editItemFormLoad } from "./editItemDOM.js";

export let itemLoad = function(item) {
    header(item);
    content(item);
    
}

function header(item) {
    let navigation = document.querySelector("nav");
    navigation.replaceChildren();
    let items = document.createElement("button");
    items.id = items;
    items.textContent = "Items";
    navigation.appendChild(items);
    let edit = document.createElement("button");
    edit.id = "edit-items";
    edit.textContent = "Edit";
    navigation.appendChild(edit);
    let toggle = document.createElement("button");
    toggle.id = "toggle-items";
    toggle.textContent = "Toggle Completion";
    navigation.appendChild(toggle);
    let deleteButton = document.createElement("button");
    deleteButton.id = "delete-item";
    deleteButton.textContent = "Delete Item";
    navigation.appendChild(deleteButton);

    eventListenerItems(item, items);
    eventListenerEdit(item, edit);
    eventListenerToggle(item, toggle);
    eventListenerDelete(item, deleteButton);
}

let content = function(item) {
    let itemDiv = document.getElementById("content");
    itemDiv.replaceChildren();
    let titleItem = document.createElement("h1");
    titleItem.textContent = `Todo list item ${item.getTitle()}`;
    itemDiv.appendChild(titleItem);
    
    let singleItemDiv = document.createElement("div");
    singleItemDiv.classList.add("single-item-div");
    let title = document.createElement("p");
    let description = document.createElement("p");
    let dueDate = document.createElement("p");
    let priority = document.createElement("p");
    let isComplete = document.createElement("p");
    title.textContent = `Title: ${item.getTitle()}`;
    description.textContent = `Description: ${item.getDescription()}`;
    dueDate.textContent = `Due Date: ${item.getDueDate()}`;
    priority.textContent = `Priority: ${item.getPriority()}`;
    isComplete.textContent = `Completed: ${item.getIsComplete()}`;
    singleItemDiv.appendChild(title);
    singleItemDiv.appendChild(description);
    singleItemDiv.appendChild(dueDate);
    singleItemDiv.appendChild(priority);
    singleItemDiv.appendChild(isComplete);
    itemDiv.appendChild(singleItemDiv);

}

function eventListenerItems(item, button) {
    button.addEventListener("click", () => {
        itemsLoad(item.getProject());
    });
}

function eventListenerEdit(item, button) {
    button.addEventListener("click", () => {
        editItemFormLoad(item);
    });
}

function eventListenerToggle(item, button) {
    button.addEventListener("click", () => {
        if (item.getIsComplete()) {
            item.setIsComplete(false);
        }
        else {
            item.setIsComplete(true);
        }
        itemLoad(item);
    });
}

function eventListenerDelete(item, button) {
    button.addEventListener("click", () => {
        let project = item.getProject();
        project.deleteItem(item);
        itemsLoad(project);
    });
}