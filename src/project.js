export class Project {
    todoItems = [];
    constructor(name) {
        this.name = name;
    }

    getName() {
        return this.name;
    }

    getTodoItems() {
        return this.todoItems;
    }

    setName(name) {
        this.name = name;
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