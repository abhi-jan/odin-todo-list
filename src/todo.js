export class Todo {
  static priorities = ["low", "medium", "high"]

  constructor(name, priority = "medium", finishDate = null, project) {
    this.id = crypto.randomUUID()
    this.name = name.trim()
    this.priority = priority
    this.completed = false
    this.createdAt = new Date()
    this.finishDate = finishDate
    this.project = project
  }
}

export default Todo