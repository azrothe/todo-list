export class Todo {
    isComplete = false;
    constructor(title, description, dueDate, priority, project) {
        this.title = title;
        this.description = description;
        this.dueDate = dueDate;
        this.priority = priority;
        this.project = project;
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

    getProject() {
        return this.project;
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

    setProject(project) {
        this.project = project;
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