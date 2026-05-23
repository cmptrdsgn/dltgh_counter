// Show today's date automatically
const today = new Date();

const options = {
    weekday: 'long',
    year: 'numeric',
    month: 'long',
    day: 'numeric'
};

document.getElementById("todayDate").innerHTML =
    today.toLocaleDateString('en-IN', options);


function calculateDLTGH() {

    const endDateInput = document.getElementById("endDate").value;

    if (!endDateInput) {
        alert("Please select the term ending date.");
        return;
    }

    const today = new Date();
    const endDate = new Date(endDateInput);

    // Remove time for accurate calculation
    today.setHours(0,0,0,0);
    endDate.setHours(0,0,0,0);

    // Difference in milliseconds
    const diffTime = endDate - today;

    // Convert to days
    const daysLeft = Math.ceil(diffTime / (1000 * 60 * 60 * 24));

    const dltghElement = document.getElementById("dltgh");
    const messageElement = document.getElementById("message");

    if (daysLeft > 0) {

        dltghElement.innerHTML = `DLTGH: ${daysLeft}`;

        if (daysLeft > 100) {
            messageElement.innerHTML =
                "Long way to go, Gentleman Cadet. Keep grinding.";
        }
        else if (daysLeft > 50) {
            messageElement.innerHTML =
                "Half battle won. Stay strong.";
        }
        else if (daysLeft > 20) {
            messageElement.innerHTML =
                "Home is getting closer!";
        }
        else if (daysLeft > 5) {
            messageElement.innerHTML =
                "Final push, Cadet!";
        }
        else {
            messageElement.innerHTML =
                "Almost there. Pack your bags!";
        }

    }
    else if (daysLeft === 0) {

        dltghElement.innerHTML = "DLTGH: 0";
        messageElement.innerHTML =
            "TERM OVER. GO HOME, GENTLEMAN CADET!";

    }
    else {

        dltghElement.innerHTML = "Term already ended.";
        messageElement.innerHTML = "";

    }
}