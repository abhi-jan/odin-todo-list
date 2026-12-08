import { projectsCollection } from "./projectList.js"
import { Project } from "./project.js"
import { saveToLocalStorage } from "./localstorage.js"

const createTaskEditor = ({ idPrefix, title, tasks, addTask, removeTask, onChange }) => {
  const fieldset = document.createElement("fieldset")
  fieldset.className = "task-editor"
  const legend = document.createElement("legend")
  legend.textContent = title
  fieldset.append(legend)

  const taskNameLabel = document.createElement("label")
  taskNameLabel.htmlFor = `${idPrefix}-name`
  taskNameLabel.textContent = "Task name"
  const taskNameInput = document.createElement("input")
  taskNameInput.id = `${idPrefix}-name`
  taskNameInput.autocomplete = "off"
  taskNameLabel.append(taskNameInput)
  fieldset.append(taskNameLabel)
  taskNameInput.addEventListener("input", () => taskNameInput.setCustomValidity(""))

  const priorityLabel = document.createElement("label")
  priorityLabel.htmlFor = `${idPrefix}-priority`
  priorityLabel.textContent = "Priority"
  const prioritySelect = document.createElement("select")
  prioritySelect.id = `${idPrefix}-priority`
  for (const priority of ["low", "medium", "high"]) {
    const option = document.createElement("option")
    option.value = priority
    option.textContent = priority
    prioritySelect.append(option)
  }
  priorityLabel.append(prioritySelect)
  fieldset.append(priorityLabel)

  const dueDateLabel = document.createElement("label")
  dueDateLabel.htmlFor = `${idPrefix}-due-date`
  dueDateLabel.textContent = "Task due date"
  const dueDateInput = document.createElement("input")
  dueDateInput.id = `${idPrefix}-due-date`
  dueDateInput.type = "date"
  dueDateLabel.append(dueDateInput)
  fieldset.append(dueDateLabel)

  const taskList = document.createElement("ul")
  taskList.className = "task-editor-list"
  fieldset.append(taskList)

  const addButton = document.createElement("button")
  addButton.type = "button"
  addButton.textContent = "Add task"
  addButton.addEventListener("click", () => {
    const name = taskNameInput.value.trim()
    if (!name) {
      taskNameInput.setCustomValidity("Enter a task name.")
      taskNameInput.reportValidity()
      return
    }

    taskNameInput.setCustomValidity("")
    addTask({
      name,
      priority: prioritySelect.value,
      finishDate: dueDateInput.value || null,
    })
    taskNameInput.value = ""
    dueDateInput.value = ""
    render()
    taskNameInput.focus()
  })
  fieldset.append(addButton)

  const deleteTasksButton = document.createElement("button")
  deleteTasksButton.type = "button"
  deleteTasksButton.textContent = "Delete tasks"

  const deleteTaskMenu = document.createElement("div")
  deleteTaskMenu.className = "delete-task-menu"
  deleteTaskMenu.hidden = true
  const deleteTaskLabel = document.createElement("label")
  deleteTaskLabel.htmlFor = `${idPrefix}-delete-task`
  deleteTaskLabel.textContent = "Choose a task to delete"
  const deleteTaskSelect = document.createElement("select")
  deleteTaskSelect.id = `${idPrefix}-delete-task`
  deleteTaskLabel.append(deleteTaskSelect)
  deleteTaskMenu.append(deleteTaskLabel)

  const deleteSelectedButton = document.createElement("button")
  deleteSelectedButton.type = "button"
  deleteSelectedButton.textContent = "Delete selected task"
  deleteSelectedButton.addEventListener("click", () => {
    const taskIndex = Number(deleteTaskSelect.value)
    if (!Number.isInteger(taskIndex) || taskIndex < 0 || taskIndex >= tasks.length) {
      return
    }

    removeTask(taskIndex)
    render()
  })
  deleteTaskMenu.append(deleteSelectedButton)
  deleteTasksButton.addEventListener("click", () => {
    deleteTaskMenu.hidden = !deleteTaskMenu.hidden
  })
  fieldset.append(deleteTasksButton, deleteTaskMenu)

  function render() {
    taskList.replaceChildren()
    deleteTaskSelect.replaceChildren()

    if (tasks.length === 0) {
      const emptyItem = document.createElement("li")
      emptyItem.textContent = "No tasks yet."
      taskList.append(emptyItem)
      deleteTaskMenu.hidden = true
    } else {
      tasks.forEach((task, index) => {
        const taskItem = document.createElement("li")
        taskItem.textContent = `${task.name} (${task.priority}) — Due: ${task.finishDate ?? "No due date"}`
        taskList.append(taskItem)

        const option = document.createElement("option")
        option.value = String(index)
        option.textContent = `${task.name} — Due: ${task.finishDate ?? "No due date"}`
        deleteTaskSelect.append(option)
      })
    }

    deleteTasksButton.disabled = tasks.length === 0
    deleteSelectedButton.disabled = tasks.length === 0
    onChange?.()
  }

  render()
  return fieldset
}

export const projects = (projectItems = projectsCollection.projectList) => {
  const content = document.getElementById("content")
  const heading = document.createElement("h1")
  heading.textContent = "Projects"

  const createProjectButton = document.createElement("button")
  createProjectButton.id = "create-project-button"
  createProjectButton.type = "button"
  createProjectButton.textContent = "Create project"

  const dialog = document.createElement("dialog")
  dialog.id = "project-dialog"

  const form = document.createElement("form")
  form.id = "project-form"

  const dialogHeading = document.createElement("h2")
  dialogHeading.textContent = "Create a project"
  form.append(dialogHeading)

  const projectNameLabel = document.createElement("label")
  projectNameLabel.htmlFor = "project-name"
  projectNameLabel.textContent = "Project name"
  const projectNameInput = document.createElement("input")
  projectNameInput.id = "project-name"
  projectNameInput.name = "name"
  projectNameInput.required = true
  projectNameInput.autocomplete = "off"
  projectNameLabel.append(projectNameInput)
  form.append(projectNameLabel)
  projectNameInput.addEventListener("input", () => {
    projectNameInput.setCustomValidity("")
  })

  const projectDueDateLabel = document.createElement("label")
  projectDueDateLabel.htmlFor = "project-due-date"
  projectDueDateLabel.textContent = "Due date"
  const projectDueDateInput = document.createElement("input")
  projectDueDateInput.id = "project-due-date"
  projectDueDateInput.name = "dueDate"
  projectDueDateInput.type = "date"
  projectDueDateLabel.append(projectDueDateInput)
  form.append(projectDueDateLabel)

  const draftTasks = []
  const addTasksButton = document.createElement("button")
  addTasksButton.id = "add-tasks-button"
  addTasksButton.type = "button"
  addTasksButton.textContent = "Add tasks"
  const draftTaskEditor = createTaskEditor({
    idPrefix: "draft-task",
    title: "Project tasks",
    tasks: draftTasks,
    addTask: (task) => draftTasks.push(task),
    removeTask: (index) => draftTasks.splice(index, 1),
  })
  draftTaskEditor.hidden = true
  addTasksButton.addEventListener("click", () => {
    draftTaskEditor.hidden = !draftTaskEditor.hidden
    addTasksButton.textContent = draftTaskEditor.hidden ? "Add tasks" : "Hide tasks"
  })
  form.append(addTasksButton, draftTaskEditor)

  const formActions = document.createElement("div")
  formActions.id = "project-form-actions"
  const cancelButton = document.createElement("button")
  cancelButton.type = "button"
  cancelButton.textContent = "Cancel"
  cancelButton.addEventListener("click", () => dialog.close())

  const submitButton = document.createElement("button")
  submitButton.type = "submit"
  submitButton.textContent = "Create project"
  formActions.append(cancelButton, submitButton)
  form.append(formActions)

  form.addEventListener("submit", (event) => {
    event.preventDefault()
    const name = projectNameInput.value.trim()
    if (!name) {
      projectNameInput.setCustomValidity("Enter a project name.")
      projectNameInput.reportValidity()
      return
    }

    const formData = new FormData(form)
    const project = new Project(
      crypto.randomUUID(),
      String(formData.get("name") ?? "").trim(),
      String(formData.get("dueDate")) || null,
    )

    for (const task of draftTasks) {
      project.addTodoItem(task.name, task.priority, task.finishDate)
    }

    projectsCollection.addProject(project)
    if (projectItems !== projectsCollection.projectList) {
      projectItems.push(project)
    }
    saveToLocalStorage()
    dialog.close()
    content.replaceChildren()
    projects(projectItems)
  })

  dialog.append(form)
  createProjectButton.addEventListener("click", () => {
    dialog.showModal()
    projectNameInput.focus()
  })

  const table = document.createElement("table")
  table.id = "projects-table"

  const columns = ["ID", "Name", "Due date", "Tasks"]
  const tableHead = document.createElement("thead")
  const headerRow = document.createElement("tr")

  for (const column of columns) {
    const header = document.createElement("th")
    header.textContent = column
    headerRow.append(header)
  }

  tableHead.append(headerRow)
  table.append(tableHead)

  const tableBody = document.createElement("tbody")
  if (projectItems.length === 0) {
    const row = document.createElement("tr")
    const cell = document.createElement("td")
    cell.colSpan = columns.length
    cell.textContent = "No projects yet."
    row.append(cell)
    tableBody.append(row)
  } else {
    for (const project of projectItems) {
      const row = document.createElement("tr")
      const values = [project.id, project.name, project.dueDate ?? "—"]
      for (const value of values) {
        const cell = document.createElement("td")
        cell.textContent = String(value)
        row.append(cell)
      }

      const tasksCell = document.createElement("td")
      const manageTasksButton = document.createElement("button")
      manageTasksButton.className = "view-project-tasks-button"
      manageTasksButton.type = "button"
      manageTasksButton.textContent = `Manage tasks (${project.todoList.length})`

      const projectTaskEditor = createTaskEditor({
        idPrefix: `project-${project.id}`,
        title: `Tasks in ${project.name}`,
        tasks: project.todoList,
        addTask: (task) => {
          project.addTodoItem(task.name, task.priority, task.finishDate)
          saveToLocalStorage()
        },
        removeTask: (index) => {
          project.removeTodoItem(index)
          saveToLocalStorage()
        },
        onChange: () => {
          manageTasksButton.textContent = `Manage tasks (${project.todoList.length})`
        },
      })
      projectTaskEditor.hidden = true
      manageTasksButton.addEventListener("click", () => {
        projectTaskEditor.hidden = !projectTaskEditor.hidden
      })
      tasksCell.append(manageTasksButton, projectTaskEditor)
      row.append(tasksCell)
      tableBody.append(row)
    }
  }

  table.append(tableBody)
  content.append(heading, createProjectButton, table, dialog)
}
