const toDoContainer = document.getElementById("todo-container");

const taskItems = [
    "📕", "🔍", "📗", "🔖", "🖋️",
    "📓", "📔", "📒", "📘", "📙",
    "📚", "📖", "🗒️", "🛍️", "✉️",
    "🖌️", "🖍️", "✏️", "📌"
];

function createTaskItem() {
    const item = document.createElement("div");

    item.innerText = taskItems[Math.floor(Math.random() * taskItems.length)];

    item.className = "absolute top-[-30px] pointer-events-none";

    item.style.left = Math.random() * 100 + "vw";
    item.style.fontSize = Math.random() * 15 + 15 + "px";
    item.style.animation = `fall ${Math.random() * 3 + 3}s linear forwards`;

    toDoContainer.appendChild(item);

    setTimeout(() => {
        item.remove();
    }, 6000);
}

setInterval(createTaskItem, 300);