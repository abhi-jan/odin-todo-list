import { projectsCollection } from "./projectList.js"

export const tasks = (projectItems = projectsCollection.projectList) => {
  const content = document.getElementById("content")
  const heading = document.createElement("h1")
  heading.textContent = "Tasks"

  const table = document.createElement("table")
  table.id = "tasks-table"

  const columns = [
    "ID",
    "Name",
    "Priority",
    "Completed",
    "Created",
    "Due date",
    "Project",
  ]
  const tableHead = document.createElement("thead")
  const headerRow = document.createElement("tr")

  for (const column of columns) {
    const header = document.createElement("th")
    header.textContent = column
    headerRow.append(header)
  }

  tableHead.append(headerRow)
  table.append(tableHead)

  const todoItems = projectItems.flatMap((project) =>
    project.todoList.map((todo) => ({ todo, project })),
  )
  const tableBody = document.createElement("tbody")

  if (todoItems.length === 0) {
    const row = document.createElement("tr")
    const cell = document.createElement("td")
    cell.colSpan = columns.length
    cell.textContent = "No tasks yet."
    row.append(cell)
    tableBody.append(row)
  } else {
    for (const { todo, project } of todoItems) {
      const row = document.createElement("tr")
      const values = [
        todo.id,
        todo.name,
        todo.priority,
        todo.completed ? "Yes" : "No",
        todo.createdAt,
        todo.finishDate ?? "—",
        project.name,
      ]

      for (const value of values) {
        const cell = document.createElement("td")
        cell.textContent = String(value)
        row.append(cell)
      }

      tableBody.append(row)
    }
  }

  table.append(tableBody)
  content.append(heading, table)
}
