export const overview = () => {
  const content = document.getElementById("content")

  const heading = document.createElement("h1")
  heading.textContent = "Overview"
  content.append(heading)

  const description = document.createElement("p")
  description.textContent = "Here's the deets"
  content.append(description)

  const taskSummary = document.createElement("div")
  taskSummary.id = "task-summary"

  const metrics = [
    { id: "total-tasks", label: "Total Tasks", value: 0 },
    { id: "in-progress-tasks", label: "In Progress", value: 0 },
    { id: "completed-tasks", label: "Completed", value: 0 },
  ]

  for (const metric of metrics) {
    const metricCard = document.createElement("div")
    metricCard.id = metric.id
    metricCard.setAttribute("role", "group")

    const label = document.createElement("p")
    label.id = `${metric.id}-label`
    label.textContent = metric.label
    metricCard.setAttribute("aria-labelledby", label.id)
    metricCard.append(label)

    const value = document.createElement("strong")
    value.id = `${metric.id}-count`
    value.textContent = String(metric.value)
    metricCard.append(value)

    taskSummary.append(metricCard)
  }

  content.append(taskSummary)

  const projectsHeading = document.createElement("h2")
  projectsHeading.textContent = "Your Projects"
  content.append(projectsHeading)

  const projects = document.createElement("div")
  projects.id = "projects"
  content.append(projects)

  const upcomingTasksHeading = document.createElement("h2")
  upcomingTasksHeading.textContent = "Upcoming Tasks"
  content.append(upcomingTasksHeading)

  const upcomingTasks = document.createElement("div")
  upcomingTasks.id = "upcoming-tasks"
  content.append(upcomingTasks)

}
