import { itemLoad } from "./itemDOM.js";

export class CurrentObjects {
    project = null;
    item = null;
    constructor(projects, project) {
        this.projects = projects;
    }

    getCurrentProjects() {
        return this.projects;
    }

    getCurrentProject() {
        return this.project;
    }

    getCurrentItem() {
        return this.item;
    }

    setCurrentProjects(projects) {
        this.projects = projects;
    }

    setCurrentProject(project) {
        this.project = project;
    }

    setCurrentItem(item) {
        this.item = item;
    }
}