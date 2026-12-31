const storedListItems = localStorage.getItem("todo-list-items");
const savedListItems = storedListItems === null ? [] : JSON.parse(storedListItems);
const listItems = savedListItems.filter(([, completed]) => !completed);
const todoList = document.getElementById("todo-list");

if (listItems.length !== savedListItems.length) {
    saveListItems(listItems);
}

document.getElementById("add-button").addEventListener("click", () => {
    listItems.push([document.getElementById("nitem").value, false]);
    saveListItems(listItems);
    displayListItems(listItems);
});

function saveListItems(listItems) {
    localStorage.setItem("todo-list-items", JSON.stringify(listItems.filter(([, completed]) => !completed)));
}

function displayListItems(listItems){
    todoList.replaceChildren();
    if(!listItems.length){
        const empty = document.createElement("li");
        empty.className = "empty-state";
        empty.textContent = "No items due soon!";
        todoList.append(empty);
        return;
    }

    for (const [index, listItem] of listItems.entries()){
        const item = document.createElement("li");
        const checkbox = document.createElement("input");
        checkbox.type = "checkbox";
        checkbox.id = `todo-item-${index}`;
        checkbox.checked = listItem[1];
        checkbox.addEventListener("change", () => {
            listItem[1] = checkbox.checked;
            saveListItems(listItems);
        });

        const label = document.createElement("label");
        label.htmlFor = checkbox.id;
        label.textContent = listItem[0];
        item.append(checkbox, label);
        todoList.append(item);
    }
}

displayListItems(listItems);