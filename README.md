# 📝 Kanban Task Management Board

A responsive **Kanban Task Management Board** built using **HTML, CSS, and Vanilla JavaScript**.

This project was created to strengthen my JavaScript fundamentals before moving towards **React.js**. It focuses on practical JavaScript concepts such as DOM manipulation, event handling, drag-and-drop functionality, dynamic element creation, and browser localStorage.

---

## 🚀 Live Project

You can add your deployed project link here:

**Live Demo:** `Add your GitHub Pages / Netlify link here`

**GitHub Repository:** `Add your repository link here`

---

## 📌 About The Project

The Kanban Task Management Board is a task management application where users can create and organize tasks according to their current status.

The application contains three columns:

* 📝 **Todo** – Tasks that need to be completed
* 🔄 **Progress** – Tasks currently being worked on
* ✅ **Done** – Completed tasks

Users can create tasks, move them between columns using **drag and drop**, delete tasks, and their tasks are automatically stored in the browser using **localStorage**.

Even after refreshing the page, previously created tasks remain available.

---

## ✨ Features

### 1. Add New Task

Users can create a new task by entering:

* Task title
* Task description

The newly created task is automatically added to the **Todo** column.

### 2. Drag and Drop

Tasks can be moved between:

* Todo
* Progress
* Done

The project uses JavaScript drag-and-drop events to handle task movement.

### 3. Delete Task

Each task contains a **Delete** button.

When the user deletes a task:

* The task is removed from the DOM.
* The column count is updated.
* The updated task data is saved to localStorage.

### 4. Task Counter

Each column displays the current number of tasks.

For example:

```text
Todo       3
Progress   2
Done       4
```

The count automatically changes when tasks are:

* Added
* Deleted
* Moved between columns

### 5. Local Storage

The project uses browser `localStorage` to persist task data.

Tasks are converted into JSON before storing them:

```javascript
localStorage.setItem("tasks", JSON.stringify(tasksData));
```

When the page is refreshed, the stored data is retrieved and the tasks are recreated dynamically.

### 6. Dynamic DOM Manipulation

Tasks are not hard-coded in HTML.

JavaScript dynamically creates task elements using:

```javascript
document.createElement("div");
```

The task content is then inserted dynamically using `innerHTML`.

---

## 🛠️ Technologies Used

* **HTML5**
* **CSS3**
* **JavaScript (ES6+)**
* **DOM Manipulation**
* **Drag and Drop API**
* **Browser localStorage**
* **Git & GitHub**

---

## 🧠 JavaScript Concepts Used

This project helped me practice the following JavaScript concepts:

### DOM Selection

Used methods such as:

```javascript
document.querySelector()
document.querySelectorAll()
```

to access elements from the HTML document.

### Event Handling

Used event listeners for different user interactions:

```javascript
addEventListener()
```

Examples include:

* `click`
* `drag`
* `dragenter`
* `dragleave`
* `dragover`
* `drop`

### Functions

The project logic is divided into functions to make the code easier to understand and maintain.

Important functions include:

```javascript
updateCount()
saveTasks()
loadTasks()
deleteTask()
addNewTask()
addDragEventsOnColumn()
```

### Array Methods

Used JavaScript array methods such as:

```javascript
forEach()
map()
Array.from()
```

to process task elements and convert them into data.

### JSON

Used:

```javascript
JSON.stringify()
JSON.parse()
```

to store and retrieve task data from localStorage.

### Local Storage

Used browser storage to persist tasks between page refreshes.

### Dynamic Elements

Task cards and their buttons are created dynamically using JavaScript.

---

## 🔄 Application Flow

The basic flow of the application is:

```text
User creates a task
        ↓
JavaScript creates task element
        ↓
Task is added to Todo
        ↓
Task count is updated
        ↓
Task data is saved in localStorage
        ↓
User can drag task
        ↓
Task moves to another column
        ↓
Count is updated
        ↓
Data is saved again
```

For deletion:

```text
User clicks Delete
        ↓
Task is removed from DOM
        ↓
Count is updated
        ↓
Updated data is saved
        ↓
Deleted task does not return after refresh
```

---

## 💾 How Local Storage Works

The application maintains task information in an object:

```javascript
let tasksData = {};
```

The tasks from each column are converted into objects containing:

```javascript
{
    title: task title,
    desc: task description
}
```

The complete task data is then stored using:

```javascript
localStorage.setItem("tasks", JSON.stringify(tasksData));
```

When the page loads, the stored data is retrieved:

```javascript
const data = JSON.parse(localStorage.getItem("tasks"));
```

The application then recreates the task elements dynamically.

---

## 📂 Project Structure

```text
kanban-board/
│
├── index.html
├── style.css
├── script.js
└── README.md
```

### `index.html`

Contains the structure of:

* Todo column
* Progress column
* Done column
* Add Task button
* Task creation modal

### `style.css`

Contains the styling and layout of the application.

### `script.js`

Contains the complete application logic including:

* Adding tasks
* Deleting tasks
* Drag and drop
* Task counting
* localStorage
* DOM manipulation

### `README.md`

Contains project documentation and information.

---

## 📚 What I Learned

While building this project, I improved my understanding of:

* JavaScript DOM manipulation
* Event listeners
* Dynamic HTML elements
* Functions and code organization
* Drag-and-drop events
* Array methods
* JSON conversion
* localStorage
* Managing application state using JavaScript
* Connecting JavaScript logic with HTML elements

Most importantly, I learned how different JavaScript concepts work together to build an interactive web application.


---

## 🎯 Purpose of This Project

This is my **second JavaScript project**, created as part of my journey to strengthen my JavaScript fundamentals.

My goal is to build a strong foundation in **Vanilla JavaScript and DOM manipulation** before moving towards **React.js**.

After completing a few JavaScript projects, I plan to start building applications using React and apply the JavaScript concepts learned through these projects.

---
## ⭐ If You Like This Project

If you find this project useful, feel free to ⭐ the repository.
