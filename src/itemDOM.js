import { itemsLoad } from "./itemsDOM.js";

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

    eventListenerItems(item, items);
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