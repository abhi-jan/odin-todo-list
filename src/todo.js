export class Todo {
  static priorities = ["low", "medium", "high"]

  constructor(name, priority = "medium", finishDate = null) {
    this.id = crypto.randomUUID()
    this.name = name.trim()
    this.priority = priority
    this.completed = false
    this.createdAt = new Date()
    this.finishDate = finishDate
  }
}

export default Todo