import Todo from "./todo.js"

export class Project {
  static projectList = []

  constructor(id, name, dueDate, todoList = []) {
    this.id = id
    this.name = name
    this.dueDate = dueDate
    this.todoList = todoList
  }

  static addProject(project) {
    this.projectList.push(project)
    return project
  }

  static removeProject(index) {
    return this.projectList.splice(index, 1)[0]
  }

  addTodoItem(name, priority = "medium", finishDate = null) {
    const todo = new Todo(name, priority, finishDate)
    this.todoList.push(todo)
    return todo
  }

  removeTodoItem(index) {
    return this.todoList.splice(index, 1)[0]
  }
}