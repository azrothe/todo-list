export let itemsLoad = function(project) {
    let itemsDiv = document.getElementById("content");
    itemsDiv.replaceChildren();
    let title = document.createElement("h1");
    title.textContent = `Todo list items in ${project.getName()}`;
    for (let item of project.getTodoItems()) {
        let itemDiv = document.createElement("div");
        itemDiv.classList.add("item-div");
        let title = document.createElement("p");
        let description = document.createElement("p");
        let dueDate = document.createElement("p");
        let priority = document.createElement("p");
        let isComplete = document.createElement("p");
        title.textContent = item.getTitle();
        description.textContent = item.getDescription();
        dueDate.textContent = item.getDueDate();
        priority.textContent = item.getPriority();
        isComplete.textContent = item.getIsComplete();
        itemDiv.appendChild(title);
        itemDiv.appendChild(description);
        itemDiv.appendChild(dueDate);
        itemDiv.appendChild(priority);
        itemDiv.appendChild(isComplete);
        itemsDiv.appendChild(itemDiv);
    }
}