export class ProjectList {
  constructor(projectList = []) {
    this.projectList = projectList
  }

  addProject(project) {
    this.projectList.push(project)
    return project
  }

  removeProject(index) {
    return this.projectList.splice(index, 1)[0]
  }
}

export const projectsCollection = new ProjectList()
