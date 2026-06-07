export class Project {
    todoItems = [];
    constructor(name, shortDescription, projects) {
        this.name = name;
        this.description = shortDescription;
        this.projects = projects;
    }

    getName() {
        return this.name;
    }

    getDescription() {
        return this.description;
    }

    getTodoItems() {
        return this.todoItems;
    }

    getProjects() {
        return this.projects;
    }

    setName(name) {
        this.name = name;
    }

    setDescription(description) {
        this.description = description;
    }

    setProjects(projects) {
        this.projects = projects;
    }

    addItem(item) {
        this.todoItems.push(item);
    }

    deleteItem(item) {
        for (let i = 0; i < this.todoItems.length; i++) {
            let index = null;
            if (this.todoItems[i] === item) {
                this.todoItems.splice(i, 1);
            }
        }
    }
}