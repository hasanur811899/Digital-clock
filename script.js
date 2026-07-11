function updateClock(){

    let now = new Date();

    let hours = now.getHours();
let ampm = hours >= 12 ? "PM" : "AM";

hours = hours % 12;
hours = hours ? hours : 12;

hours = String(hours).padStart(2, '0');
    let minutes = String(now.getMinutes()).padStart(2, '0');
    let seconds = String(now.getSeconds()).padStart(2, '0');

    document.getElementById("time").innerHTML =
        `${hours}:${minutes}:${seconds}`;

    let options = {
        weekday: 'long',
        year: 'numeric',
        month: 'long',
        day: 'numeric'
    };

    document.getElementById("date").innerHTML =
        now.toLocaleDateString('en-US', options);
}

setInterval(updateClock,1000);
updateClock();