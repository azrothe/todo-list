export class Projects {
    projects = [];
    
    getProjects() {
        return this.projects;
    }

    addProject(project) {
        this.projects.push(project);
    }

    deleteProject(project) {
        for (let i = 0; i < this.projects.length; i++) {
            let index = null;
            if (this.projects[i] === project) {
                this.projects.splice(i, 1);
            }
        }
    }
}