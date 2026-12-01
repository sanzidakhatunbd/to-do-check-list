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


const inputBox = document.querySelector("#input-box");
const listContainer = document.querySelector("#list-container");

function addTask(){
    if(inputBox.value === ''){
        alert("You must write something!");
    }
    else{
        let li = document.createElement("li");
        li.innerHTML = inputBox.value;
        listContainer.appendChild(li);
        let span = document.createElement("span");
        span.innerHTML = "/u00d7";
        li.appendChild(span);
    }
    inputBox.value = "";
}