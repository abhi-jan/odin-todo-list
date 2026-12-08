import { Project } from "./project.js"
import { projectsCollection } from "./projectList.js"
import Todo from "./todo.js"

const STORAGE_KEY = "odin-todo-list"

const isRecord = (value) =>
  value !== null && typeof value === "object" && !Array.isArray(value)

const requireString = (value, fieldName) => {
  if (typeof value !== "string") {
    throw new TypeError(`Saved ${fieldName} must be a string.`)
  }
  return value
}

const restoreProject = (storedProject) => {
  if (!isRecord(storedProject) || !Array.isArray(storedProject.todoList)) {
    throw new TypeError("Saved project data is invalid.")
  }

  const project = new Project(
    requireString(storedProject.id, "project id"),
    requireString(storedProject.name, "project name"),
    storedProject.dueDate,
  )

  if (project.dueDate !== null && typeof project.dueDate !== "string") {
    throw new TypeError("Saved project due date must be a string or null.")
  }

  project.todoList = storedProject.todoList.map((storedTodo) => {
    if (!isRecord(storedTodo)) {
      throw new TypeError("Saved task data is invalid.")
    }

    const name = requireString(storedTodo.name, "task name")
    const id = requireString(storedTodo.id, "task id")
    const priority = requireString(storedTodo.priority, "task priority")
    const createdAtValue = requireString(storedTodo.createdAt, "task creation date")
    const createdAt = new Date(createdAtValue)

    if (!Todo.priorities.includes(priority)) {
      throw new TypeError("Saved task priority is invalid.")
    }
    if (Number.isNaN(createdAt.getTime())) {
      throw new TypeError("Saved task creation date is invalid.")
    }
    if (typeof storedTodo.completed !== "boolean") {
      throw new TypeError("Saved task completion status must be a boolean.")
    }
    if (storedTodo.finishDate !== null && typeof storedTodo.finishDate !== "string") {
      throw new TypeError("Saved task due date must be a string or null.")
    }

    const todo = new Todo(name, priority, storedTodo.finishDate, project)
    todo.id = id
    todo.completed = storedTodo.completed
    todo.createdAt = createdAt
    return todo
  })

  return project
}

export const loadFromLocalStorage = () => {
  const savedProjects = localStorage.getItem(STORAGE_KEY)
  if (savedProjects === null) {
    return projectsCollection.projectList
  }

  const parsedProjects = JSON.parse(savedProjects)
  if (!Array.isArray(parsedProjects)) {
    throw new TypeError("Saved project list must be an array.")
  }

  const restoredProjects = parsedProjects.map(restoreProject)
  projectsCollection.projectList.length = 0
  for (const project of restoredProjects) {
    projectsCollection.addProject(project)
  }

  return projectsCollection.projectList
}

export const saveToLocalStorage = () => {
  const storedProjects = projectsCollection.projectList.map((project) => ({
    id: project.id,
    name: project.name,
    dueDate: project.dueDate,
    todoList: project.todoList.map((todo) => ({
      id: todo.id,
      name: todo.name,
      priority: todo.priority,
      completed: todo.completed,
      createdAt: todo.createdAt.toISOString(),
      finishDate: todo.finishDate,
    })),
  }))

  localStorage.setItem(STORAGE_KEY, JSON.stringify(storedProjects))
}
