// Function to add student dynamically
function addStudent() {
    let name = document.getElementById("studentName").value;
    let company = document.getElementById("companyName").value;

    if (name === "" || company === "") {
        alert("Please enter both fields!");
        return;
    }

    let li = document.createElement("li");
    li.textContent = name + " - " + company;

    document.getElementById("studentList").appendChild(li);

    // Clear inputs
    document.getElementById("studentName").value = "";
    document.getElementById("companyName").value = "";
}

// AJAX using Fetch API
function loadStudents() {
    fetch("Students.json")
        .then(response => response.json())
        .then(data => {
            let list = document.getElementById("studentList");

            data.forEach(student => {
                let li = document.createElement("li");
                li.textContent = student.name + " - " + student.company;
                list.appendChild(li);
            });
        })
        .catch(error => console.error("Error loading data:", error));
}