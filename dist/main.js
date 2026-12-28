let currtab = 'tasks';
const tasks = document.querySelector("#tasks");
const habits = document.querySelector("#habits");
const focus = document.querySelector("#focus");
const streaks = document.querySelector("#streaks");
const tasks_icon = document.querySelector("#tasks_icon");
const habits_icon = document.querySelector("#habits_icon");
const focus_icon = document.querySelector("#focus_icon");
const streaks_icon = document.querySelector("#Streaks_icon");
function returnele(ct) {
    if (ct === 'tasks')
        return tasks;
    else if (ct === 'habits')
        return habits;
    else if (ct === 'focus')
        return focus;
    else
        return streaks;
}
function returnicon(ct) {
    if (ct === 'tasks')
        return tasks_icon;
    else if (ct === 'habits')
        return habits_icon;
    else if (ct === 'focus')
        return focus_icon;
    else
        return streaks_icon;
}
function showscreen(name) {
    const oldscreen = returnele(currtab);
    const newscreen = returnele(name);
    const oldicon = returnicon(currtab);
    const newicon = returnicon(name);
    if (oldscreen && newscreen && oldicon && newicon) {
        oldscreen.hidden = true;
        newscreen.hidden = false;
        currtab = name;
        oldicon.classList.remove("choosen");
        newicon.classList.add("choosen");
    }
}
tasks_icon?.addEventListener("click", () => {
    showscreen('tasks');
});
habits_icon?.addEventListener("click", () => {
    showscreen('habits');
});
focus_icon?.addEventListener("click", () => {
    showscreen('focus');
});
streaks_icon?.addEventListener("click", () => {
    showscreen('streaks');
});
export {};
//# sourceMappingURL=main.js.map