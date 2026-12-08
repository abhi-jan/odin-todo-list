import Todo from "./todo.js"

export class Project {
  constructor(id, name, dueDate, todoList = []) {
    this.id = id
    this.name = name
    this.dueDate = dueDate
    this.todoList = todoList
  }

  addTodoItem(name, priority = "medium", finishDate = null) {
    const todo = new Todo(name, priority, finishDate, this)
    this.todoList.push(todo)
    return todo
  }

  removeTodoItem(index) {
    return this.todoList.splice(index, 1)[0]
  }
}