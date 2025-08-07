document.getElementById("attendanceForm").addEventListener("submit", function(event) {
    event.preventDefault(); // Prevent form from reloading the page

    const name = document.getElementById("studentName").value;
    const roll = document.getElementById("rollNumber").value;
    const status = document.getElementById("attendanceStatus").value;

    const message = `Attendance submitted: ${name} (${roll}) - ${status}`;
    document.getElementById("confirmationMessage").textContent = message;

    // Optionally clear form
    this.reset();
});
