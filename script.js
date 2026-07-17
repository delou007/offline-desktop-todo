function renderTasks(tasks) {
    document.getElementById("daily-tasks").innerHTML = "";
    document.getElementById("priority-high").innerHTML = "";
    document.getElementById("priority-medium").innerHTML = "";
    document.getElementById("priority-low").innerHTML = "";
    document.getElementById("completed-tasks").innerHTML = "";

    for (let task of tasks) {
        if (task.is_completed == true) {
            document.getElementById("completed-tasks").innerHTML += `
            <li class="task-item completed">
            <input type="checkbox" onchange="toggleTask(${task.id})" checked>
            <span class="task-text">${task.task_name}</span>
            <span class="timestamp">${task.completed_at}</span>
            </li>
            `;
        } else {
            if (task.is_daily == true) {
                document.getElementById("daily-tasks").innerHTML += `
                <li class="task-item">
                <input type="checkbox" onchange="toggleTask(${task.id})">
                <span class="task-text">${task.task_name}</span>
                </li>
                `;
            } else {
                var priorityLevel = task.priority.toLowerCase();
                document.getElementById(`priority-${priorityLevel}`).innerHTML += `
                <li class="task-item priority-${priorityLevel}">
                <input type="checkbox" onchange="toggleTask(${task.id})">
                <span class="task-text">${task.task_name}</span>
                </li>
                `;
            }
        }
    }
}

// Asks Python for the real task list, then draws it.
// "await" pauses this function until Python's answer comes back.
async function loadTasks() {
    let tasks = await window.pywebview.api.get_tasks();
    renderTasks(tasks);
}

// Reads what the user typed, sends it to Python, then redraws
// with whatever Python sends back (the full updated list).
async function addTask() {
    var taskInput = document.getElementById("task-input");
    var prioritySelect = document.getElementById("priority-select");

    var taskName = taskInput.value.trim();
    if (taskName === "") {
        return; // don't add empty tasks
    }

    var priority = prioritySelect.value;

    // Which view is currently visible decides is_daily.
    // If daily view is showing, this is a daily task (priority gets ignored on render anyway).
    // If all-tasks view is showing, priority is respected.
    var dailyView = document.getElementById("daily-tasks-view");
    var isDaily = !dailyView.classList.contains("hidden");

    let tasks = await window.pywebview.api.add_task(taskName, priority, isDaily);
    renderTasks(tasks);

    taskInput.value = ""; // clear the input for the next task
}

// Called when a checkbox is clicked. Doesn't decide anything itself —
// just tells Python "flip this one," then redraws with the result.
async function toggleTask(id) {
    let tasks = await window.pywebview.api.mark_completed(id);
    renderTasks(tasks);
}

window.addEventListener('pywebviewready', function () {
    console.log("The python is ready.");

    loadTasks(); // get real data and draw it on first launch

    var switchContainer = document.getElementById("view-switch-container");
    var buttonDailyTasks = document.getElementById("btn-daily-tasks");
    var buttonAllTasks = document.getElementById("btn-all-tasks");
    var allTasksView = document.getElementById("all-tasks-view");
    var dailyTasksView = document.getElementById("daily-tasks-view");

    var archiveButton = document.getElementById("btn-archive");
    var activeWorkspace = document.getElementById("active-workspace");
    var archiveWorkspace = document.getElementById("archive-workspace");

    // Closes the archive view and un-highlights the archive button.
    // Called by Daily/All so they always win over the archive being open.
    function closeArchive() {
        archiveWorkspace.classList.add("hidden");
        activeWorkspace.classList.remove("hidden");
        archiveButton.classList.remove("active");
    }

    buttonDailyTasks.addEventListener('click', function () {
        closeArchive();
        switchContainer.classList.remove("all-tasks-active");
        buttonDailyTasks.classList.add("active");
        buttonAllTasks.classList.remove("active");
        allTasksView.classList.add("hidden");
        dailyTasksView.classList.remove("hidden");
    });

    buttonAllTasks.addEventListener('click', function () {
        closeArchive();
        switchContainer.classList.add("all-tasks-active");
        buttonAllTasks.classList.add("active");
        buttonDailyTasks.classList.remove("active");
        dailyTasksView.classList.add("hidden");
        allTasksView.classList.remove("hidden");
    });

    // Archive only ever toggles its own state now. Getting deselected
    // is Daily/All's job (via closeArchive), not the archive button's own click.
    archiveButton.addEventListener('click', function () {
        if (archiveWorkspace.classList.contains("hidden")) {
            archiveWorkspace.classList.remove("hidden");
            activeWorkspace.classList.add("hidden");
            archiveButton.classList.add("active");
        } else {
            closeArchive();
        }
    });

    var addButton = document.getElementById("add-btn");
    addButton.addEventListener('click', function () {
        addTask();
    });

    var taskInput = document.getElementById("task-input");
    taskInput.addEventListener('keydown', function (event) {
        if (event.key === "Enter") {
            addTask();
        }
    });

    // --- Effects toggle (for lightweight mode, e.g. Linux without GPU) ---
    var effectsButton = document.getElementById("btn-effects");

    // Restore whatever the user picked last time the app ran
    if (localStorage.getItem("effectsDisabled") === "true") {
        document.body.classList.add("no-effects");
        effectsButton.classList.add("active");
    }

    effectsButton.addEventListener('click', function () {
        document.body.classList.toggle("no-effects");
        effectsButton.classList.toggle("active");

        var isDisabled = document.body.classList.contains("no-effects");
        localStorage.setItem("effectsDisabled", isDisabled);
    });
});
