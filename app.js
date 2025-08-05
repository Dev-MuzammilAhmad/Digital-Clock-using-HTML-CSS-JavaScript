
let time = document.getElementById("time");
let timeFormat = document.getElementById("time-format");
let dayName = document.getElementById("day-name");
let todayDate = document.getElementById("today-date");

let format1 = document.getElementById("format-12h");
let format2 = document.getElementById("format-24h");

let Format = 12;

format1.addEventListener("click", () => {
    Format = 12;
    format1.style.background = "Green";
    format1.style.color = "White";

    format2.style.background = "";
    format2.style.color = "";
});

format2.addEventListener("click", () => {
    Format = 24;
    format2.style.background = "Green";
    format2.style.color = "White";

    format1.style.background = "White";
    format1.style.color = "Black";
});

document.addEventListener("DOMContentLoaded", () => {
    setInterval(showTime, 1000);
});

const showTime = () => {
    let date = new Date();

    let hours = date.getHours();
    let minutes = date.getMinutes();
    let seconds = date.getSeconds();

    let today = date.getDate();
    let day = date.getDay();
    let month = date.getMonth();
    let year = date.getFullYear();

    let monthList = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];

    let dayList = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];

    let Day = dayList[day];
    let Month = monthList[month];

    if (Format == 12) {
        let prepend = (hours >= 12) ? "PM" : "AM";
        hours = (hours >= 12) ? hours - 12 : hours;


        if (hours === 0 && prepend === "PM") {
            if (minutes === 0 && seconds === 0) {
                hours = 12;
                prepend = "Noon";
            }
            else {
                hours = 12;
                prepend = "PM";
            }
        }


        if (hours === 0 && prepend === "AM") {
            if (minutes === 0 && seconds === 0) {
                hours = 12;
                prepend = "Midnight";
            }
            else {
                hours = 12;
                prepend = "AM";
            }
        }
        hours = (hours < 10) ? `0${hours}` : hours;
        minutes = (minutes < 10) ? `0${minutes}` : minutes;
        seconds = (seconds < 10) ? `0${seconds}` : seconds;

        time.innerText = `${hours} : ${minutes} : ${seconds}`;
        timeFormat.innerText = prepend;

        dayName.innerText = Day;
        todayDate.innerText = `${today} ${Month} ${year}`;


    }

    else if (Format == 24) {

        hours = (hours < 10) ? `0${hours}` : hours;
        minutes = (minutes < 10) ? `0${minutes}` : minutes;
        seconds = (seconds < 10) ? `0${seconds}` : seconds;

        time.innerText = `${hours} : ${minutes} : ${seconds}`;
        timeFormat.innerText = "";

        dayName.innerText = Day;
        todayDate.innerText = `${today} ${Month} ${year}`;
    }

}