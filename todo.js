function addTask() {
    let input = document.getElementById("taskInput");
    if (input.value.trim() === "") return; // Khali task add nahi hoga

    let li = document.createElement("li");
    
    // Task ka text ek span mein rakhte hain (Behtar practice)
    let textSpan = document.createElement("span");
    textSpan.textContent = input.value;
    li.appendChild(textSpan);

    // --- DELETE OPERATION ---
    let deleteBtn = document.createElement("button");
    deleteBtn.innerText = "Delete";
    deleteBtn.onclick = function() { li.remove(); };

    // --- UPDATE OPERATION ---
    let editBtn = document.createElement("button");
    editBtn.innerText = "Edit";
    editBtn.onclick = function() {
        let newText = prompt("Edit Task:", textSpan.textContent);
        if (newText) textSpan.textContent = nayaText;
    };

    li.appendChild(editBtn);
    li.appendChild(deleteBtn);
    document.getElementById("taskList").appendChild(li);

    input.value = ""; // Input clear
}