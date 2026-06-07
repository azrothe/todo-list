export class Project {
    todoItems = [];
    constructor(name, shortDescription) {
        this.name = name;
        this.description = shortDescription;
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

    setName(name) {
        this.name = name;
    }

    setDescription(description) {
        this.description = description;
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