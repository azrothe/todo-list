import { itemsLoad } from "./itemsDOM.js";
import { editItemFormLoad } from "./editItemDOM.js";
import { storeObjects } from "./storeData.js";

export let itemLoad = function(currentObjects) {
    header(currentObjects);
    content(currentObjects);
    
}

function header(currentObjects) {
    let navigation = document.querySelector("nav");
    navigation.replaceChildren();
    let header = document.createElement("h1");
    header.textContent = "Todo"
    navigation.appendChild(header);
    let items = document.createElement("button");
    items.id = items;
    items.textContent = "Items";
    navigation.appendChild(items);
    let edit = document.createElement("button");
    edit.id = "edit-items";
    edit.textContent = "Edit Item";
    navigation.appendChild(edit);
    let toggle = document.createElement("button");
    toggle.id = "toggle-items";
    toggle.textContent = "Toggle Completion";
    navigation.appendChild(toggle);
    let deleteButton = document.createElement("button");
    deleteButton.id = "delete-item";
    deleteButton.textContent = "Delete Item";
    navigation.appendChild(deleteButton);

    eventListenerItems(currentObjects, items);
    eventListenerEdit(currentObjects, edit);
    eventListenerToggle(currentObjects, toggle);
    eventListenerDelete(currentObjects, deleteButton);
}

let content = function(currentObjects) {
    let content = document.getElementById("content");
    content.replaceChildren();
    let titleItem = document.createElement("h1");
    titleItem.textContent = `Todo list item ${currentObjects.getCurrentItem().getTitle()}`;
    content.appendChild(titleItem);
    let itemDiv = document.createElement("div");
    itemDiv.classList.add("item-expanded-div");
    content.appendChild(itemDiv);
    
    let singleItemDiv = document.createElement("div");
    singleItemDiv.classList.add("single-item-div");
    let title = document.createElement("p");
    let dueDate = document.createElement("p");
    let priority = document.createElement("p");
    let isComplete = document.createElement("p");
    let description = document.createElement("p");
    title.textContent = `Title: ${currentObjects.getCurrentItem().getTitle()}`;
    dueDate.textContent = `Due Date: ${currentObjects.getCurrentItem().getDueDate()}`;
    priority.textContent = `Priority: ${currentObjects.getCurrentItem().getPriority()}`;
    isComplete.textContent = `Completed: ${currentObjects.getCurrentItem().getIsComplete()}`;
    description.textContent = `Description: ${currentObjects.getCurrentItem().getDescription()}`;
    singleItemDiv.appendChild(title);
    singleItemDiv.appendChild(dueDate);
    singleItemDiv.appendChild(priority);
    singleItemDiv.appendChild(isComplete);
    singleItemDiv.appendChild(description);
    itemDiv.appendChild(singleItemDiv);

}

function eventListenerItems(currentObjects, button) {
    button.addEventListener("click", () => {
        itemsLoad(currentObjects);
    });
}

function eventListenerEdit(currentObjects, button) {
    button.addEventListener("click", () => {
        editItemFormLoad(currentObjects);
    });
}

function eventListenerToggle(currentObjects, button) {
    button.addEventListener("click", () => {
        currentObjects.getCurrentItem().toggleIsComplete();
        itemLoad(currentObjects);
    });
}

function eventListenerDelete(currentObjects, button) {
    button.addEventListener("click", () => {
        currentObjects.getCurrentProject().deleteItem(currentObjects.getCurrentItem());
        storeObjects(currentObjects);

        itemsLoad(currentObjects);
    });
}