/* =========================================
   NAVIGATION
========================================= */

function toggleMenu() {
    document.getElementById("navMenu").classList.toggle("active");
}


function scrollToSection(id) {
    document.getElementById(id).scrollIntoView({
        behavior: "smooth"
    });
}


function showPage(id) {
    const element = document.getElementById(id);

    if (element) {
        element.scrollIntoView({
            behavior: "smooth"
        });
    }
}


/* =========================================
   DARK MODE
========================================= */

function toggleDarkMode() {

    document.body.classList.toggle("dark");

    const darkMode = document.body.classList.contains("dark");

    localStorage.setItem("darkMode", darkMode);

    const button = document.querySelector(".theme-btn");

    if (darkMode) {
        button.textContent = "☀️";
    } else {
        button.textContent = "🌙";
    }
}


window.addEventListener("DOMContentLoaded", function () {

    const savedMode = localStorage.getItem("darkMode");

    if (savedMode === "true") {
        document.body.classList.add("dark");

        const button = document.querySelector(".theme-btn");

        if (button) {
            button.textContent = "☀️";
        }
    }

});


/* =========================================
   LOGIN / SIGNUP MODALS
========================================= */

function openLogin() {

    document.getElementById("signupModal")
        .classList.remove("active");

    document.getElementById("loginModal")
        .classList.add("active");
}


function openSignup() {

    document.getElementById("loginModal")
        .classList.remove("active");

    document.getElementById("signupModal")
        .classList.add("active");
}


function closeModal() {

    document.querySelectorAll(".modal")
        .forEach(modal => {
            modal.classList.remove("active");
        });

}


/* =========================================
   SIGNUP
========================================= */

function signupUser(event) {

    event.preventDefault();

    const name =
        document.getElementById("signupName").value;

    const email =
        document.getElementById("signupEmail").value;

    const password =
        document.getElementById("signupPassword").value;

    const accountType =
        document.getElementById("accountType").value;


    const user = {
        name: name,
        email: email,
        password: password,
        type: accountType
    };


    localStorage.setItem(
        "healthcareUser",
        JSON.stringify(user)
    );


    alert(
        "🎉 Account created successfully!\n\n" +
        "Welcome to MediCare, " + name + "!"
    );


    closeModal();

}


/* =========================================
   LOGIN
========================================= */

function loginUser(event) {

    event.preventDefault();

    const email =
        document.getElementById("loginEmail").value;

    const password =
        document.getElementById("loginPassword").value;


    const savedUser =
        JSON.parse(
            localStorage.getItem("healthcareUser")
        );


    if (!savedUser) {

        alert(
            "No account found.\nPlease create an account first."
        );

        return;
    }


    if (
        email === savedUser.email &&
        password === savedUser.password
    ) {

        alert(
            "✅ Login successful!\n\n" +
            "Welcome back, " +
            savedUser.name +
            "!"
        );

        closeModal();

    } else {

        alert(
            "❌ Invalid email or password."
        );

    }

}


/* =========================================
   APPOINTMENT
========================================= */

document
    .getElementById("appointmentForm")
    .addEventListener("submit", function (event) {

        event.preventDefault();


        const doctor =
            document.getElementById("doctor").value;

        const date =
            document.getElementById("appointmentDate").value;

        const time =
            document.getElementById("appointmentTime").value;

        const reason =
            document.getElementById("appointmentReason").value;


        const appointment = {
            doctor,
            date,
            time,
            reason
        };


        localStorage.setItem(
            "appointment",
            JSON.stringify(appointment)
        );


        alert(
            "✅ Appointment booked successfully!\n\n" +
            doctor +
            "\n" +
            date +
            " at " +
            time
        );


        this.reset();

    });


/* =========================================
   BMI CALCULATOR
========================================= */

function calculateBMI() {

    const height =
        parseFloat(
            document.getElementById("height").value
        );

    const weight =
        parseFloat(
            document.getElementById("weight").value
        );


    if (!height || !weight || height <= 0 || weight <= 0) {

        alert(
            "Please enter a valid height and weight."
        );

        return;
    }


    const heightMeters = height / 100;

    const bmi =
        weight /
        (heightMeters * heightMeters);


    const roundedBMI =
        bmi.toFixed(1);


    document.getElementById("bmiValue")
        .textContent = roundedBMI;


    let status = "";


    if (bmi < 18.5) {

        status = "Underweight";

    } else if (bmi < 25) {

        status = "Normal";

    } else if (bmi < 30) {

        status = "Overweight";

    } else {

        status = "Obese";

    }


    document.getElementById("bmiStatus")
        .textContent = status;


    document.getElementById("dashboardBMI")
        .textContent = roundedBMI;


    localStorage.setItem(
        "bmi",
        roundedBMI
    );

}


/* =========================================
   SYMPTOM CHECKER
========================================= */

function checkSymptoms() {

    const selected =
        Array.from(
            document.querySelectorAll(
                ".symptoms input:checked"
            )
        ).map(
            checkbox => checkbox.value
        );


    const result =
        document.getElementById("symptomResult");


    if (selected.length === 0) {

        result.innerHTML =
            "⚠️ Please select at least one symptom.";

        return;
    }


    let message = "";


    if (
        selected.includes("fever") &&
        selected.includes("cough") &&
        selected.includes("cold")
    ) {

        message = `
            <strong>Possible common conditions:</strong><br>
            • Common cold<br>
            • Flu<br>
            • Viral infection
            <br><br>
            💡 Rest, stay hydrated and monitor your symptoms.
        `;

    } else if (
        selected.includes("headache") &&
        selected.includes("fatigue")
    ) {

        message = `
            <strong>Possible general causes:</strong><br>
            • Lack of sleep<br>
            • Dehydration<br>
            • Stress
            <br><br>
            💡 Consider rest and adequate hydration.
        `;

    } else if (
        selected.includes("stomach")
    ) {

        message = `
            <strong>Possible causes:</strong><br>
            • Indigestion<br>
            • Dietary changes<br>
            • Mild stomach upset
            <br><br>
            💡 Monitor your symptoms and stay hydrated.
        `;

    } else {

        message = `
            <strong>General health information:</strong><br>
            Your selected symptoms can have several possible causes.
            <br><br>
            Please consult a qualified healthcare professional
            if symptoms persist or become severe.
        `;

    }


    message += `
        <br><br>
        ⚠️ <strong>Important:</strong>
        This demo symptom checker is for educational purposes only
        and does not provide a medical diagnosis.
    `;


    result.innerHTML = message;

}


/* =========================================
   MEDICINE REMINDER
========================================= */

function openMedicine() {

    document
        .getElementById("medicineModal")
        .classList.add("active");


    displayMedicines();

}


function addMedicine(event) {

    event.preventDefault();


    const name =
        document.getElementById("medicineName").value;

    const time =
        document.getElementById("medicineTime").value;


    let medicines =
        JSON.parse(
            localStorage.getItem("medicines")
        ) || [];


    medicines.push({
        name: name,
        time: time
    });


    localStorage.setItem(
        "medicines",
        JSON.stringify(medicines)
    );


    alert(
        "💊 Medicine reminder added!"
    );


    event.target.reset();

    displayMedicines();

}


function displayMedicines() {

    const list =
        document.getElementById("medicineList");


    const medicines =
        JSON.parse(
            localStorage.getItem("medicines")
        ) || [];


    if (medicines.length === 0) {

        list.innerHTML =
            "<p>No medicine reminders yet.</p>";

        return;
    }


    list.innerHTML = `
        <h3 style="margin:20px 0 10px">
            Your Reminders
        </h3>
    `;


    medicines.forEach(
        function (medicine, index) {

            list.innerHTML += `
                <div style="
                    display:flex;
                    justify-content:space-between;
                    align-items:center;
                    padding:12px;
                    margin-top:8px;
                    background:#eef6ff;
                    border-radius:10px;
                ">

                    <span>
                        💊 ${medicine.name}
                    </span>

                    <strong>
                        ${medicine.time}
                    </strong>

                    <button
                        onclick="deleteMedicine(${index})"
                        style="
                            border:none;
                            background:#ffeded;
                            color:#d33;
                            padding:6px 8px;
                            border-radius:6px;
                        "
                    >
                        Delete
                    </button>

                </div>
            `;

        }
    );

}


function deleteMedicine(index) {

    let medicines =
        JSON.parse(
            localStorage.getItem("medicines")
        ) || [];


    medicines.splice(index, 1);


    localStorage.setItem(
        "medicines",
        JSON.stringify(medicines)
    );


    displayMedicines();

}


function markMedicine(button) {

    button.textContent = "✓ Taken";

    button.style.background = "#dff8e9";

    button.style.color = "#16864c";

}


/* =========================================
   HEALTH RECORDS
========================================= */

function openRecords() {

    scrollToSection("records");

}


function viewRecord(recordName) {

    alert(
        "📋 " +
        recordName +
        "\n\n" +
        "Demo medical record.\n\n" +
        "In a real application, the patient's secure medical record would be displayed here."
    );

}


/* =========================================
   CHATBOT
========================================= */

function openChatbot() {

    document
        .getElementById("chatbot")
        .classList.add("active");

}


function closeChatbot() {

    document
        .getElementById("chatbot")
        .classList.remove("active");

}


function handleChatKey(event) {

    if (event.key === "Enter") {

        sendMessage();

    }

}


function sendMessage() {

    const input =
        document.getElementById("chatInput");

    const message =
        input.value.trim();


    if (!message) {
        return;
    }


    const messages =
        document.getElementById("chatMessages");


    messages.innerHTML += `
        <div class="user-message">
            ${escapeHTML(message)}
        </div>
    `;


    input.value = "";


    const reply =
        getBotResponse(
            message.toLowerCase()
        );


    setTimeout(
        function () {

            messages.innerHTML += `
                <div class="bot-message">
                    ${reply}
                </div>
            `;

            messages.scrollTop =
                messages.scrollHeight;

        },
        500
    );

}


function getBotResponse(message) {

    if (
        message.includes("hello") ||
        message.includes("hi")
    ) {

        return "Hello! 👋 How can I help you today?";

    }


    if (
        message.includes("fever") ||
        message.includes("temperature")
    ) {

        return `
            Fever can have many causes. 🌡️
            Rest, stay hydrated and monitor your temperature.
            If symptoms are severe or persistent,
            please contact a healthcare professional.
        `;

    }


    if (
        message.includes("headache")
    ) {

        return `
            Headaches can have many causes including stress,
            dehydration or lack of sleep. 💧
            If your headache is severe, sudden or persistent,
            seek medical attention.
        `;

    }


    if (
        message.includes("appointment") ||
        message.includes("doctor")
    ) {

        return `
            📅 You can book an appointment using the
            Appointment Booking section on this website.
        `;

    }


    if (
        message.includes("medicine")
    ) {

        return `
            💊 You can add medicines using the
            Medicine Reminder feature.
        `;

    }


    if (
        message.includes("bmi")
    ) {

        return `
            📊 You can calculate your BMI using the
            Health Tracker section.
        `;

    }


    if (
        message.includes("thank")
    ) {

        return "You're welcome! 😊 Stay healthy!";

    }


    return `
        I'm a demo healthcare assistant. 🤖
        I can help with appointments, medicines,
        BMI and general health information.
        <br><br>
        For medical diagnosis or emergencies,
        please contact a qualified healthcare professional.
    `;

}


function escapeHTML(text) {

    const div =
        document.createElement("div");

    div.textContent = text;

    return div.innerHTML;

}


/* =========================================
   OPEN FEATURES
========================================= */

function openSymptomChecker() {

    scrollToSection("symptoms");

}


function openHealth() {

    scrollToSection("health");

}


/* =========================================
   CLOSE MODALS BY CLICKING OUTSIDE
========================================= */

document.querySelectorAll(".modal")
    .forEach(function (modal) {

        modal.addEventListener(
            "click",
            function (event) {

                if (event.target === modal) {

                    modal.classList.remove("active");

                }

            }
        );

    });
