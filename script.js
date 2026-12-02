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


// const inputBox = document.querySelector("#input-box");
// const listContainer = document.querySelector("#list-container");

// function addTask(){
//     if(inputBox.value === ''){
//         alert("You must write something!");
//     }
//     else{
//         let li = document.createElement("li");
//         li.innerHTML = inputBox.value;
//         listContainer.appendChild(li);
//         let span = document.createElement("span");
//         span.innerHTML = "&times";
//         li.appendChild(span);
//     }
//     inputBox.value = "";
// }


const inputBox = document.querySelector("#input-box");
const listContainer = document.querySelector("#list-container");

const liClass =
    "list-none text-[17px] py-3 pr-10 pl-12.5 select-none cursor-pointer relative " +
    "before:content-[''] before:absolute before:w-7 before:h-7 before:rounded-full " +
    "before:bg-cover before:bg-center before:left-2 before:top-1/2 before:-translate-y-1/2";

const spanClass =
    "absolute right-2 top-1/2 -translate-y-1/2 w-7 h-7 leading-7 text-center " +
    "rounded-full text-gray-500 hover:bg-orange-100";

function addTask() {
    const text = inputBox.value.trim();

    if (text === "") {
        alert("You must write something!");
        return;
    }

    const li = document.createElement("li");
    // li.className = liClass;
    li.textContent = text;

    const span = document.createElement("span");
    span.className = spanClass;
    span.innerHTML = "&times;";
    li.appendChild(span);

    listContainer.appendChild(li);
    inputBox.value = "";
}

// Enter chaple-o task add hobe
// inputBox.addEventListener("keydown", (e) => {
//     if (e.key === "Enter") addTask();
// });

// Click handle: li te click korle check/uncheck, × e click korle delete
listContainer.addEventListener("click", (e) => {
    if (e.target.tagName === "LI") {
        e.target.classList.toggle("checked");
    } else if (e.target.tagName === "SPAN") {
        e.target.parentElement.remove();
    }
});