import { overview } from "./overview.js"
import { tasks } from "./tasks.js"
import { projects } from "./projects.js"
import { loadFromLocalStorage } from "./localstorage.js"

loadFromLocalStorage()

const content = document.getElementById("content")

document.getElementById("overview-sidebar-item").addEventListener("click", () => {
  content.replaceChildren()
  overview()
})

document.getElementById("tasks-sidebar-item").addEventListener("click", () => {
  content.replaceChildren()
  tasks()
})

document.getElementById("projects-sidebar-item").addEventListener("click", () => {
  content.replaceChildren()
  projects()
})

overview()
