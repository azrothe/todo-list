export class Todo {
    isComplete = false;
    constructor(title, description, dueDate, priority) {
        this.title = title;
        this.description = description;
        this.dueDate = dueDate;
        this.priority = priority;
    }

    getTitle() {
        return this.title;
    }

    getDescription() {
        return this.description;
    }

    getDueDate() {
        return this.dueDate;
    }

    getPriority() {
        return this.priority;
    }

    getIsComplete() {
        return this.isComplete;
    }

    setTitle(title) {
        this.title = title;
    }

    setDescription(description) {
        this.description = description;
    }

    setDueDate(dueDate) {
        this.dueDate = dueDate;
    }

    setPriority(priority) {
        this.priority = priority;
    }

    setIsComplete(isComplete) {
        this.isComplete = isComplete;
    }

    toggleIsComplete(isComplete) {
        if (this.isComplete) {
            this.isComplete = false;
        }
        else {
            this.isComplete = true;
        }
    }
}