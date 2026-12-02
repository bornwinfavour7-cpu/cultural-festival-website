
/* FESTIVAL EVENT SCHEDULE */

const schedules = {

    day1: [
        {
            time: "9:00 AM",
            activity: "Opening Ceremony"
        },
        {
            time: "11:00 AM",
            activity: "Traditional Dance Performance"
        },
        {
            time: "1:00 PM",
            activity: "Cultural Exhibition"
        },
        {
            time: "3:00 PM",
            activity: "Community Celebration"
        }
    ],

    day2: [
        {
            time: "9:00 AM",
            activity: "Traditional Fashion Parade"
        },
        {
            time: "11:00 AM",
            activity: "Traditional Food Exhibition"
        },
        {
            time: "2:00 PM",
            activity: "Music and Dance Competition"
        },
        {
            time: "4:00 PM",
            activity: "Cultural Entertainment"
        }
    ],

    day3: [
        {
            time: "10:00 AM",
            activity: "Traditional Wrestling"
        },
        {
            time: "12:00 PM",
            activity: "Cultural Awards"
        },
        {
            time: "2:00 PM",
            activity: "Special Guest Performances"
        },
        {
            time: "4:00 PM",
            activity: "Closing Ceremony"
        }
    ]

};


// SELECT SCHEDULE ELEMENTS

const buttons = document.querySelectorAll(".tab-btn");

const scheduleContent =
    document.getElementById("schedule-content");


// FUNCTION TO DISPLAY SCHEDULE

function showSchedule(day) {

    scheduleContent.innerHTML = "";

    const activities = schedules[day];

    activities.forEach(item => {

        const activityDiv = document.createElement("div");

        activityDiv.classList.add("schedule-item");

        activityDiv.innerHTML = `
            <strong>${item.time}</strong>
            <p>${item.activity}</p>
        `;

        scheduleContent.appendChild(activityDiv);

    });

}


// CLICK EVENT FOR SCHEDULE TABS

buttons.forEach(button => {

    button.addEventListener("click", function() {

        const selectedDay = this.dataset.day;

        buttons.forEach(btn => {
            btn.classList.remove("active");
        });

        this.classList.add("active");

        showSchedule(selectedDay);

    });

});


// DISPLAY DAY 1 BY DEFAULT

showSchedule("day1");


// CONTACT FORM FUNCTIONALITY

const contactForm =
    document.getElementById("contact-form");

contactForm.addEventListener("submit", function(event) {

    event.preventDefault();

    const name =
        document.getElementById("name").value.trim();

    const message =
        document.getElementById("form-message");

    if (name === "") {

        message.textContent = "Please enter your name.";

        return;

    }

    message.textContent =
        "Thank you, " + name +
        "! Your enquiry has been received.";

    contactForm.reset();

});
