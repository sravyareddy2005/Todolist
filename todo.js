function addTask() {
    // input box nundi text teesukuntam
    var input = document.getElementById("taskInput");
    var task = input.value;

    // empty check
    if (task == "") {
        alert("Enter something bro!");
        return;
    }

    // new list item create chestham
    var li = document.createElement("li");

    // text set chestham
    li.textContent = task;

    // delete button create chestham
    var btn = document.createElement("button");
    btn.textContent = "Delete";

    // button click ayithe task remove avvali
    btn.onclick = function () {
        li.remove();
    };

    // button ni list item ki add chestham
    li.appendChild(btn);

    // list lo add chestham
    document.getElementById("taskList").appendChild(li);

    // input clear chestham
    input.value = "";
}