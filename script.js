let tasksData = {}

const todo = document.querySelector('#todo');
const progress = document.querySelector('#progress');
const done = document.querySelector('#Done');

const column = [todo, progress, done];

let dragElement = null;


// ================= UPDATE COUNT =================

function updateCount() {

    [todo, progress, done].forEach(col => {

        const tasks = col.querySelectorAll(".task");
        const count = col.querySelector(".right");

        count.innerHTML = tasks.length;

    })
}


// ================= SAVE TASKS =================

function saveTasks() {

    column.forEach(col => {

        const tasks = col.querySelectorAll(".task");

        tasksData[col.id] = Array.from(tasks).map(t => {

            return {
                title: t.querySelector("h2").innerHTML,
                desc: t.querySelector("p").innerHTML
            }

        })

    })

    localStorage.setItem("tasks", JSON.stringify(tasksData));

}


// ================= DELETE TASK =================

function deleteTask(div) {

    div.remove();

    updateCount();

    saveTasks();

}


// ================= LOAD TASKS =================

function loadTasks() {

    if (localStorage.getItem("tasks")) {

        const data = JSON.parse(localStorage.getItem("tasks"));

        console.log(data);

        for (const col in data) {

            const column = document.querySelector(`#${col}`);

            data[col].forEach(task => {

                const div = document.createElement("div");

                div.classList.add("task");

                div.setAttribute("draggable", "true");

                div.innerHTML = `
                    <h2>${task.title}</h2>
                    <p>${task.desc}</p>
                    <button class="button">Delete</button>
                `;


                // Drag functionality
                div.addEventListener("drag", (e) => {

                    dragElement = div;

                });


                // Delete functionality
                const deleteButton = div.querySelector(".button");

                deleteButton.addEventListener("click", () => {

                    deleteTask(div);

                });


                column.appendChild(div);

            })

        }

    }

    updateCount();

}


// ================= DRAG & DROP =================

function addDragEventsOnColumn(column) {

    column.addEventListener("dragenter", (e) => {

        e.preventDefault();

        column.classList.add("hover-over");

    })


    column.addEventListener("dragleave", (e) => {

        e.preventDefault();

        column.classList.remove("hover-over");

    })


    column.addEventListener("dragover", (e) => {

        e.preventDefault();

    })


    column.addEventListener("drop", (e) => {

        e.preventDefault();

        column.appendChild(dragElement);

        column.classList.remove("hover-over");

        updateCount();

        saveTasks();

        console.log("droped", dragElement, column);

    })

}


// ================= ADD NEW TASK =================

function addNewTask() {

    const tasktitle = document.querySelector("#task-title-input").value;

    const taskdesc = document.querySelector("#task-desc-input").value;


    const div = document.createElement("div");

    div.classList.add("task");

    div.setAttribute("draggable", "true");


    div.innerHTML = `
        <h2>${tasktitle}</h2>
        <p>${taskdesc}</p>
        <button class="button">Delete</button>
    `;


    // Drag functionality
    div.addEventListener("drag", (e) => {

        dragElement = div;

    });


    // Delete functionality
    const deleteButton = div.querySelector(".button");

    deleteButton.addEventListener("click", () => {

        deleteTask(div);

    });


    // Add task to Todo column
    column[0].appendChild(div);


    updateCount();

    saveTasks();

}


// ================= MODAL =================

const togglemodelbutton = document.querySelector("#toggal-modal");

const modalnew = document.querySelector(".modal");

const modalBg = document.querySelector(".modal .bg");

const addTaskButton = document.querySelector("#add-new-task");


// Open / close modal
togglemodelbutton.addEventListener("click", () => {

    modalnew.classList.toggle("active");

});


// Close modal by clicking background
modalBg.addEventListener("click", () => {

    modalnew.classList.remove("active");

});


// Add task button
addTaskButton.addEventListener("click", () => {

    addNewTask();

    modalnew.classList.remove("active");

});


// ================= START DRAG & DROP =================

addDragEventsOnColumn(todo);

addDragEventsOnColumn(progress);

addDragEventsOnColumn(done);


// ================= LOAD SAVED TASKS =================

loadTasks();